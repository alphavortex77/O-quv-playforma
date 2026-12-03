export type CategoryId = 'combat' | 'moral' | 'logic' | 'math' | 'physics' | 'weapons';

export type CombatBranchId = 'otish' | 'taktik' | 'muhandis' | 'tibbiy' | 'mutaxasis';

export type DifficultyLevel = 'standard' | 'advanced' | 'professor';

export type DtmSubjectId = 'onatili' | 'tarix' | 'matematika' | 'fizika' | 'ingliz';

export interface Question {
  id: string;
  cat: CategoryId;
  combatBranch?: CombatBranchId;
  difficulty: DifficultyLevel;
  principle: string;
  q: string;
  a: [string, string, string, string];
  c: 0 | 1 | 2 | 3;
  explanation: string;
  rationales: [string, string, string, string];
  source: string;
  weaponTag?: string;
  dtmSubject?: DtmSubjectId;
  dtmPoints?: number;
  sertifikatModuleId?: string;
}

export interface WeaponGuideModule {
  id: string;
  name: string;
  questionCount: number;
  specsSummary: string;
  caliberOrType: string;
  effectiveRange: string;
  rateOrPower: string;
  weightOrMass: string;
  manualKeyRule: string;
}

export interface WeaponTicket {
  id: string;
  number: number;
  title: string;
  topic: string;
  description: string;
  plannedQuestions: number;
  modules: WeaponGuideModule[];
}

export type QuizMode = 'instant' | 'exam';

export type SessionKind =
  | 'ticket'
  | 'quick'
  | 'category'
  | 'mistakes'
  | 'weapon-ticket'
  | 'dtm'
  | 'sertifikat'
  | 'daily';

export interface QuizSession {
  id: string;
  kind: SessionKind;
  ticketNumber?: number;
  sertifikatModuleId?: string;
  facultyId?: string;
  title: string;
  questions: Question[];
  answers: Array<number | null>;
  locked: Record<number, boolean>;
  flagged: Record<number, boolean>;
  elim: Record<number, number[]>;
  mode: QuizMode;
  idx: number;
  startedAt: number;
  elapsedSeconds: number;
  durationSeconds: number | null;
  paused: boolean;
}

export interface CategoryScoreStat {
  cat: CategoryId;
  total: number;
  correct: number;
  wrong: number;
  blank: number;
  score: number;
  maxScore: number;
}

export interface QuizScoreSummary {
  score: number;
  maxScore: number;
  percentage: number;
  correct: number;
  wrong: number;
  blank: number;
  passed: boolean;
  gradeLabel: string;
  byCategory: Record<CategoryId, CategoryScoreStat>;
}

export interface AttemptRecord {
  id: string;
  title: string;
  kind: SessionKind;
  ticketNumber?: number;
  sertifikatModuleId?: string;
  facultyId?: string;
  mode: QuizMode;
  completedAt: number;
  elapsedSeconds: number;
  score: number;
  maxScore: number;
  percentage: number;
  correct: number;
  wrong: number;
  blank: number;
  byCategory: Record<CategoryId, CategoryScoreStat>;
  wrongQuestionIds: string[];
}

export type AppView =
  | 'platform'
  | 'dashboard'
  | 'community'
  | 'dtm'
  | 'sertifikat'
  | 'profile'
  | 'owner'
  | 'home'
  | 'tickets'
  | 'qurollar'
  | 'academy-docs'
  | 'audiobooks'
  | 'quiz'
  | 'result'
  | 'catalog';

export type PlatformFacultyId = 'military' | 'stem' | 'languages' | 'library';

export type CertificateModuleKind = 'subject' | 'language';

export interface CertificateModule {
  id: string;
  code: string;
  kind: CertificateModuleKind;
  title: string;
  subtitle: string;
  categoryLabel: string;
  questionCount?: number;
}

export interface StudyLessonFormula {
  label: string;
  value: string;
}

export interface StudyLessonCheckQuestion {
  q: string;
  a: [string, string, string, string];
  c: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface StudyLesson {
  id: string;
  faculty: PlatformFacultyId;
  title: string;
  subtitle: string;
  durationMinutes: number;
  relatedCategory: CategoryId;
  relatedDtmSubject?: DtmSubjectId;
  relatedWeaponTicketNumber?: number;
  summary: string;
  keyRules: string[];
  formulasOrArticles: StudyLessonFormula[];
  workedExample: {
    prompt: string;
    solution: string;
  };
  checkQuestion?: StudyLessonCheckQuestion;
  studyTip?: string;
  simulatorType?: 'ballistics' | 'circuit';
}

export interface PlatformFacultyMeta {
  id: PlatformFacultyId;
  kicker: string;
  title: string;
  description: string;
  targetView: AppView;
  badgeText: string;
  categories: CategoryId[];
}

export type ThemeMode = 'light' | 'dark';

export type NeonAccent = 'gold' | 'cyan' | 'emerald' | 'rgb';

export interface SingleUserAccount {
  login: string;
  password: string;
  fullName: string;
  registeredAt: number;
  targetTrack?: string;
}

