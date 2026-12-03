import test from "node:test";
import assert from "node:assert/strict";
import {
  enqueueOfflineAttempt,
  flushOfflineAttempts,
  getPendingOfflineCount,
  loadPendingOfflineAttempts,
} from "./offlineSync";
import type { AttemptRecord } from "../types/quiz";

function makeMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, value: string) {
      map.set(key, value);
    },
  };
}

function makeAttempt(id: string): AttemptRecord {
  return {
    id,
    title: `Oflayn test ${id}`,
    kind: "quick",
    mode: "instant",
    completedAt: Date.now(),
    elapsedSeconds: 95,
    score: 16,
    maxScore: 20,
    percentage: 80,
    correct: 16,
    wrong: 4,
    blank: 0,
    byCategory: {
      combat: { cat: "combat", total: 5, correct: 4, wrong: 1, blank: 0, score: 4, maxScore: 5 },
      moral: { cat: "moral", total: 4, correct: 3, wrong: 1, blank: 0, score: 3, maxScore: 4 },
      logic: { cat: "logic", total: 4, correct: 3, wrong: 1, blank: 0, score: 3, maxScore: 4 },
      math: { cat: "math", total: 3, correct: 3, wrong: 0, blank: 0, score: 3, maxScore: 3 },
      physics: { cat: "physics", total: 4, correct: 3, wrong: 1, blank: 0, score: 3, maxScore: 4 },
      weapons: { cat: "weapons", total: 0, correct: 0, wrong: 0, blank: 0, score: 0, maxScore: 0 },
    },
    wrongQuestionIds: [],
  };
}

test("offlineSync queues attempts without duplicates and preserves when offline", async () => {
  const storage = makeMemoryStorage();
  enqueueOfflineAttempt(makeAttempt("att-1"), storage);
  enqueueOfflineAttempt(makeAttempt("att-1"), storage);
  enqueueOfflineAttempt(makeAttempt("att-2"), storage);

  assert.equal(getPendingOfflineCount(storage), 2);
  assert.equal(loadPendingOfflineAttempts(storage).length, 2);

  const offlineRes = await flushOfflineAttempts({
    storage,
    isOnline: false,
    postSyncBatch: async () => ({ ok: true }),
  });
  assert.equal(offlineRes.skippedOffline, true);
  assert.equal(offlineRes.flushedCount, 0);
  assert.equal(getPendingOfflineCount(storage), 2);
});

test("offlineSync flushes queued attempts once online returns and removes acknowledged IDs", async () => {
  const storage = makeMemoryStorage();
  enqueueOfflineAttempt(makeAttempt("att-a"), storage);
  enqueueOfflineAttempt(makeAttempt("att-b"), storage);

  const firestoreSaved: string[] = [];
  const res = await flushOfflineAttempts({
    storage,
    isOnline: true,
    postSyncBatch: async (batch) => ({
      ok: true,
      syncedIds: batch.map((item) => item.id),
    }),
    saveFirestoreAttempt: async (item) => {
      firestoreSaved.push(item.id);
    },
  });

  assert.equal(res.skippedOffline, false);
  assert.equal(res.flushedCount, 2);
  assert.equal(res.remainingCount, 0);
  assert.deepEqual(firestoreSaved, ["att-a", "att-b"]);
  assert.equal(getPendingOfflineCount(storage), 0);
});
