import type { AttemptRecord } from "../types/quiz";

export const OFFLINE_SYNC_QUEUE_KEY = "oquv_platforma_offline_attempts_queue_v1";
export const OFFLINE_SYNC_EVENT = "oquv-offline-sync-change";

export interface OfflineSyncState {
  pendingCount: number;
  syncing: boolean;
  lastSyncedAt: number | null;
}

function notifySyncChange(detail?: Partial<OfflineSyncState>): void {
  if (typeof window === "undefined" || typeof window.dispatchEvent !== "function") return;
  try {
    window.dispatchEvent(new CustomEvent(OFFLINE_SYNC_EVENT, { detail }));
  } catch {
    // ignore in non-DOM test environments
  }
}

export function loadPendingOfflineAttempts(
  storage?: Pick<Storage, "getItem"> | null
): AttemptRecord[] {
  const store =
    storage !== undefined
      ? storage
      : typeof window !== "undefined"
        ? window.localStorage
        : null;
  if (!store) return [];
  try {
    const raw = store.getItem(OFFLINE_SYNC_QUEUE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is AttemptRecord =>
        Boolean(item) &&
        typeof item === "object" &&
        typeof item.id === "string" &&
        item.id.length > 0
    );
  } catch {
    return [];
  }
}

function persistPendingQueue(
  queue: readonly AttemptRecord[],
  storage?: Pick<Storage, "setItem"> | null
): void {
  const store =
    storage !== undefined
      ? storage
      : typeof window !== "undefined"
        ? window.localStorage
        : null;
  if (!store) return;
  try {
    store.setItem(OFFLINE_SYNC_QUEUE_KEY, JSON.stringify(queue.slice(-150)));
  } catch {
    // ignore quota error
  }
}

export function enqueueOfflineAttempt(
  attempt: AttemptRecord,
  storage?: Pick<Storage, "getItem" | "setItem"> | null
): AttemptRecord[] {
  const existing = loadPendingOfflineAttempts(storage);
  if (existing.some((item) => item.id === attempt.id)) {
    return existing;
  }
  const updated = [...existing, attempt].slice(-150);
  persistPendingQueue(updated, storage);
  notifySyncChange({ pendingCount: updated.length, syncing: false });
  return updated;
}

export function removeSyncedAttemptIds(
  syncedIds: readonly string[],
  storage?: Pick<Storage, "getItem" | "setItem"> | null
): AttemptRecord[] {
  if (syncedIds.length === 0) return loadPendingOfflineAttempts(storage);
  const removeSet = new Set(syncedIds);
  const remaining = loadPendingOfflineAttempts(storage).filter((item) => !removeSet.has(item.id));
  persistPendingQueue(remaining, storage);
  notifySyncChange({
    pendingCount: remaining.length,
    syncing: false,
    lastSyncedAt: Date.now(),
  });
  return remaining;
}

export function getPendingOfflineCount(storage?: Pick<Storage, "getItem"> | null): number {
  return loadPendingOfflineAttempts(storage).length;
}

export interface FlushOfflineAttemptsOptions {
  storage?: Pick<Storage, "getItem" | "setItem"> | null;
  isOnline?: boolean;
  postSyncBatch: (attempts: AttemptRecord[]) => Promise<{ ok: boolean; syncedIds?: string[] }>;
  saveFirestoreAttempt?: (attempt: AttemptRecord) => Promise<void>;
}

export interface FlushOfflineAttemptsResult {
  flushedCount: number;
  remainingCount: number;
  skippedOffline: boolean;
}

export async function flushOfflineAttempts(
  options: FlushOfflineAttemptsOptions
): Promise<FlushOfflineAttemptsResult> {
  const online =
    options.isOnline !== undefined
      ? options.isOnline
      : typeof navigator !== "undefined"
        ? navigator.onLine
        : true;
  const queue = loadPendingOfflineAttempts(options.storage);
  if (!online || queue.length === 0) {
    return {
      flushedCount: 0,
      remainingCount: queue.length,
      skippedOffline: !online,
    };
  }

  notifySyncChange({ pendingCount: queue.length, syncing: true });

  try {
    const res = await options.postSyncBatch(queue);
    if (!res.ok) {
      notifySyncChange({ pendingCount: queue.length, syncing: false });
      return {
        flushedCount: 0,
        remainingCount: queue.length,
        skippedOffline: false,
      };
    }

    const ackIds =
      Array.isArray(res.syncedIds) && res.syncedIds.length > 0
        ? res.syncedIds
        : queue.map((a) => a.id);

    if (options.saveFirestoreAttempt) {
      for (const rec of queue) {
        if (!ackIds.includes(rec.id)) continue;
        try {
          await options.saveFirestoreAttempt(rec);
        } catch {
          // do not fail entire sync if optional cloud backup fails
        }
      }
    }

    const remaining = removeSyncedAttemptIds(ackIds, options.storage);
    return {
      flushedCount: queue.length - remaining.length,
      remainingCount: remaining.length,
      skippedOffline: false,
    };
  } catch {
    notifySyncChange({ pendingCount: queue.length, syncing: false });
    return {
      flushedCount: 0,
      remainingCount: queue.length,
      skippedOffline: false,
    };
  }
}
