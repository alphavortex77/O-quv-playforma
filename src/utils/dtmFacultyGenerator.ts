import { DTM_FACULTY_TRACKS, type DtmFacultyTrack } from "../data/dtmFaculties";
import { DTM_QUESTION_BANK } from "../data/dtmQuestions";
import type { DtmSubjectId, Question } from "../types/quiz";
import { buildCertificateModuleBank } from "./milliySertifikatBankGenerator";
import { mulberry32, shuffleArray } from "./quizEngine";

export const DTM_FACULTY_BANK_SIZE = 500;
export const DTM_EXAM_QUESTION_COUNT = 90; // 30 mandatory (1.1) + 30 primary (3.1) + 30 secondary (2.1) = 189.0 pts

const FACULTY_CACHE = new Map<string, Question[]>();

const MODULE_TO_DTM_SUBJECT: Record<string, DtmSubjectId> = {
  "cert-sub-onatili": "onatili",
  "cert-sub-ozb-tarix": "tarix",
  "cert-sub-matematika": "matematika",
  "cert-sub-fizika": "fizika",
  "cert-lang-english": "ingliz",
};

function hashFacultyId(id: string): number {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function tagFacultyQuestion(
  q: Question,
  faculty: DtmFacultyTrack,
  index: number,
  pts: number,
  roleLabel: string,
  moduleId: string
): Question {
  return {
    ...q,
    id: `dtm-fac-${faculty.id}-q${index + 1}`,
    dtmSubject: MODULE_TO_DTM_SUBJECT[moduleId] ?? q.dtmSubject,
    dtmPoints: pts,
    source: "dtm-faculty",
    sertifikatModuleId: undefined,
    principle: `${faculty.title} · ${roleLabel}`,
  };
}

export function buildDtmFacultyBank(facultyId: string): Question[] {
  const cached = FACULTY_CACHE.get(facultyId);
  if (cached) return cached;

  const faculty = DTM_FACULTY_TRACKS.find((f) => f.id === facultyId);
  if (!faculty) return [];

  const primaryBank = buildCertificateModuleBank(faculty.primaryModuleId);
  const secondaryBank = buildCertificateModuleBank(faculty.secondaryModuleId);
  const onatiliBank = buildCertificateModuleBank("cert-sub-onatili");
  const tarixBank = buildCertificateModuleBank("cert-sub-ozb-tarix");
  const matBank = buildCertificateModuleBank("cert-sub-matematika");

  const usedStems = new Set<string>();
  const collected: Question[] = [];

  const pushUnique = (
    srcPool: readonly Question[],
    offset: number,
    limit: number,
    pts: number,
    roleLabel: string,
    moduleId: string
  ) => {
    let added = 0;
    const n = srcPool.length;
    for (let step = 0; step < n && added < limit; step++) {
      const candidate = srcPool[(offset + step) % n];
      const stemKey = candidate.q.trim().toLowerCase();
      if (usedStems.has(stemKey)) continue;
      usedStems.add(stemKey);
      collected.push(
        tagFacultyQuestion(candidate, faculty, collected.length, pts, roleLabel, moduleId)
      );
      added++;
    }
  };

  // Primary subject: 210 questions (3.1 points)
  pushUnique(primaryBank, 0, 210, 3.1, faculty.primarySubjectName, faculty.primaryModuleId);

  // Secondary subject: 170 questions (2.1 points)
  pushUnique(
    secondaryBank,
    20,
    170,
    2.1,
    faculty.secondarySubjectName,
    faculty.secondaryModuleId
  );

  // Mandatory Core Subjects: 40 + 40 + 40 = 120 questions (1.1 points) from tail offsets to avoid overlapping primary/secondary
  pushUnique(onatiliBank, 260, 40, 1.1, "Majburiy: Ona tili", "cert-sub-onatili");
  pushUnique(tarixBank, 260, 40, 1.1, "Majburiy: O‘zbekiston tarixi", "cert-sub-ozb-tarix");
  pushUnique(matBank, 260, 40, 1.1, "Majburiy: Matematika", "cert-sub-matematika");

  // Top up to exact 500 if any stem overlapped across shared banks
  if (collected.length < DTM_FACULTY_BANK_SIZE) {
    pushUnique(
      primaryBank,
      250,
      DTM_FACULTY_BANK_SIZE - collected.length,
      3.1,
      faculty.primarySubjectName,
      faculty.primaryModuleId
    );
  }
  if (collected.length < DTM_FACULTY_BANK_SIZE) {
    pushUnique(
      secondaryBank,
      250,
      DTM_FACULTY_BANK_SIZE - collected.length,
      2.1,
      faculty.secondarySubjectName,
      faculty.secondaryModuleId
    );
  }
  if (collected.length < DTM_FACULTY_BANK_SIZE) {
    pushUnique(
      DTM_QUESTION_BANK,
      0,
      DTM_FACULTY_BANK_SIZE - collected.length,
      1.1,
      "Majburiy fanlar bazasi",
      "cert-sub-matematika"
    );
  }

  const finalBank = collected.slice(0, DTM_FACULTY_BANK_SIZE);
  FACULTY_CACHE.set(facultyId, finalBank);
  return finalBank;
}

export type DtmFacultySessionMode = "dtm90" | "mix100" | 1 | 2 | 3 | 4 | 5;

export function buildDtmFacultySessionQuestions(
  facultyId: string,
  mode: DtmFacultySessionMode = "dtm90",
  seed: number = Date.now()
): Question[] {
  const bank = buildDtmFacultyBank(facultyId);
  if (bank.length === 0) return [];

  if (mode === "dtm90") {
    const rng = mulberry32(seed ^ hashFacultyId(facultyId));
    const mandatoryPool = bank.filter((q) => Math.abs((q.dtmPoints ?? 1.1) - 1.1) < 0.05);
    const primaryPool = bank.filter((q) => Math.abs((q.dtmPoints ?? 0) - 3.1) < 0.05);
    const secondaryPool = bank.filter((q) => Math.abs((q.dtmPoints ?? 0) - 2.1) < 0.05);

    // Build exact 30 Mandatory (1.1) + 30 Primary (3.1) + 30 Secondary (2.1) = 90 Qs = 189.0 max score
    const man = shuffleArray(mandatoryPool, rng).slice(0, 30);
    const pri = shuffleArray(primaryPool, rng).slice(0, 30);
    const sec = shuffleArray(secondaryPool, rng).slice(0, 30);
    return [...man, ...pri, ...sec];
  }

  if (mode === "mix100") {
    const rng = mulberry32(seed ^ hashFacultyId(facultyId));
    return shuffleArray(bank, rng).slice(0, 100);
  }

  const variantIdx = Math.max(0, Math.min(4, mode - 1));
  const start = variantIdx * 100;
  return bank.slice(start, start + 100);
}

/**
 * Fast O(1)-per-bank question lookup for Mistakes & Saved drills without loading unused 18,500+ banks upfront.
 */
export function resolveDynamicBankQuestionsByIds(
  ids: readonly string[],
  staticBank: readonly Question[]
): Question[] {
  if (ids.length === 0) return [];
  const staticMap = new Map<string, Question>();
  for (const q of staticBank) staticMap.set(q.id, q);

  const msCache = new Map<string, Map<string, Question>>();
  const dtmCache = new Map<string, Map<string, Question>>();
  const resolved: Question[] = [];

  for (const id of ids) {
    const fromStatic = staticMap.get(id);
    if (fromStatic) {
      resolved.push(fromStatic);
      continue;
    }

    // Milliy Sertifikat pattern: ms-${moduleId}-q${n}
    const msMatch = id.match(/^ms-(.+)-q\d+$/);
    if (msMatch) {
      const modId = msMatch[1];
      let map = msCache.get(modId);
      if (!map) {
        map = new Map(buildCertificateModuleBank(modId).map((q) => [q.id, q]));
        msCache.set(modId, map);
      }
      const hit = map.get(id);
      if (hit) resolved.push(hit);
      continue;
    }

    // DTM Faculty pattern: dtm-fac-${facultyId}-q${n}
    const facMatch = id.match(/^dtm-fac-(.+)-q\d+$/);
    if (facMatch) {
      const facId = facMatch[1];
      let map = dtmCache.get(facId);
      if (!map) {
        map = new Map(buildDtmFacultyBank(facId).map((q) => [q.id, q]));
        dtmCache.set(facId, map);
      }
      const hit = map.get(id);
      if (hit) resolved.push(hit);
    }
  }

  return resolved;
}
