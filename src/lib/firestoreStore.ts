import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Unsubscribe,
} from "firebase/firestore";
import type { AttemptRecord, CategoryId, CategoryScoreStat } from "../types/quiz";
import { db, handleFirestoreError, OperationType } from "./firebase";

const VALID_ID_REGEX = /^[a-zA-Z0-9_\-]+$/;

function clampStr(val: string, maxLen: number, fallback: string): string {
  const trimmed = val.trim();
  if (!trimmed) return fallback;
  return trimmed.slice(0, maxLen);
}

function sanitizeCategoryMap(
  byCategory: Record<CategoryId, CategoryScoreStat>
): Record<string, { total: number; correct: number; wrong: number; blank: number; score: number; maxScore: number }> {
  const out: Record<
    string,
    { total: number; correct: number; wrong: number; blank: number; score: number; maxScore: number }
  > = {};
  const keys = Object.keys(byCategory).slice(0, 10) as CategoryId[];
  for (const k of keys) {
    const stat = byCategory[k];
    if (!stat) continue;
    out[k] = {
      total: Math.max(0, Math.round(stat.total)),
      correct: Math.max(0, Math.round(stat.correct)),
      wrong: Math.max(0, Math.round(stat.wrong)),
      blank: Math.max(0, Math.round(stat.blank)),
      score: Math.max(0, Number(stat.score.toFixed(2))),
      maxScore: Math.max(0, Number(stat.maxScore.toFixed(2))),
    };
  }
  return out;
}

export interface CloudUserProfile {
  uid: string;
  email: string;
  displayName: string;
  targetTrack: string;
}

export async function ensureCloudUserProfile(
  uid: string,
  profile: Omit<CloudUserProfile, "uid">
): Promise<void> {
  if (!VALID_ID_REGEX.test(uid)) return;
  const userPath = `users/${uid}`;
  const ref = doc(db, "users", uid);

  try {
    const snap = await getDoc(ref);
    const displayName = clampStr(profile.displayName, 120, "Talaba");
    const targetTrack = clampStr(profile.targetTrack, 120, "Akademik Modullar");
    const email = clampStr(profile.email, 200, "student@example.com");

    if (!snap.exists()) {
      await setDoc(ref, {
        uid,
        email,
        displayName,
        targetTrack,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        displayName,
        targetTrack,
        email,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }
}

export async function saveAttemptToFirestore(
  uid: string,
  attempt: AttemptRecord
): Promise<void> {
  if (!VALID_ID_REGEX.test(uid)) return;
  const safeId = attempt.id.replace(/[^a-zA-Z0-9_\-]/g, "_").slice(0, 128);
  const path = `users/${uid}/attempts/${safeId}`;
  const ref = doc(db, "users", uid, "attempts", safeId);

  const payload: Record<string, unknown> = {
    id: safeId,
    uid,
    title: clampStr(attempt.title, 200, "O‘quv testi"),
    kind: attempt.kind,
    mode: attempt.mode,
    completedAt: Math.max(1, Math.round(attempt.completedAt)),
    elapsedSeconds: Math.min(86400, Math.max(0, Math.round(attempt.elapsedSeconds))),
    score: Math.max(0, Number(attempt.score.toFixed(2))),
    maxScore: Math.max(1, Number(attempt.maxScore.toFixed(2))),
    percentage: Math.min(100, Math.max(0, Math.round(attempt.percentage))),
    correct: Math.max(0, Math.round(attempt.correct)),
    wrong: Math.max(0, Math.round(attempt.wrong)),
    blank: Math.max(0, Math.round(attempt.blank)),
    byCategory: sanitizeCategoryMap(attempt.byCategory),
    wrongQuestionIds: attempt.wrongQuestionIds
      .filter((id) => typeof id === "string" && id.length <= 120)
      .slice(0, 150),
    createdAt: serverTimestamp(),
  };

  if (typeof attempt.ticketNumber === "number" && attempt.ticketNumber >= 1 && attempt.ticketNumber <= 100) {
    payload.ticketNumber = Math.round(attempt.ticketNumber);
  }
  if (typeof attempt.facultyId === "string" && attempt.facultyId.trim()) {
    payload.facultyId = clampStr(attempt.facultyId, 80, "dtm");
  }
  if (typeof attempt.sertifikatModuleId === "string" && attempt.sertifikatModuleId.trim()) {
    payload.sertifikatModuleId = clampStr(attempt.sertifikatModuleId, 80, "cert");
  }

  try {
    await setDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeUserAttempts(
  uid: string,
  onData: (attempts: AttemptRecord[]) => void,
  onError: (err: Error) => void
): Unsubscribe {
  const path = `users/${uid}/attempts`;
  const q = query(
    collection(db, "users", uid, "attempts"),
    where("uid", "==", uid),
    orderBy("completedAt", "desc")
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const records: AttemptRecord[] = snapshot.docs.map((d) => {
        const raw = d.data() as Record<string, unknown>;
        return {
          id: String(raw.id ?? d.id),
          title: String(raw.title ?? "Test"),
          kind: raw.kind as AttemptRecord["kind"],
          mode: raw.mode as AttemptRecord["mode"],
          completedAt: Number(raw.completedAt ?? Date.now()),
          elapsedSeconds: Number(raw.elapsedSeconds ?? 0),
          score: Number(raw.score ?? 0),
          maxScore: Number(raw.maxScore ?? 100),
          percentage: Number(raw.percentage ?? 0),
          correct: Number(raw.correct ?? 0),
          wrong: Number(raw.wrong ?? 0),
          blank: Number(raw.blank ?? 0),
          ticketNumber: typeof raw.ticketNumber === "number" ? raw.ticketNumber : undefined,
          facultyId: typeof raw.facultyId === "string" ? raw.facultyId : undefined,
          sertifikatModuleId:
            typeof raw.sertifikatModuleId === "string" ? raw.sertifikatModuleId : undefined,
          byCategory: (raw.byCategory ?? {}) as AttemptRecord["byCategory"],
          wrongQuestionIds: Array.isArray(raw.wrongQuestionIds)
            ? raw.wrongQuestionIds.map(String)
            : [],
        };
      });
      onData(records);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}
