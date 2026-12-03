import type { AppView } from "./quiz";

export type UserRole = "OWNER" | "ADMIN" | "USER";

export type UserStatus = "active" | "suspended";

export type PermissionKey =
  | "manage_design"
  | "manage_backgrounds"
  | "manage_media"
  | "manage_content"
  | "manage_sections"
  | "manage_navigation"
  | "manage_users"
  | "manage_admins"
  | "manage_permissions"
  | "manage_subjects"
  | "manage_questions"
  | "view_analytics"
  | "manage_security";

export type AdminPermissions = Record<PermissionKey, boolean>;

export type ProfileSubTab = "overview" | "edit" | "account" | "security";

export interface AvatarCropSettings {
  zoom: number; // 1.0 - 2.4
  offsetX: number; // -50 to 50 (%)
  offsetY: number; // -50 to 50 (%)
}

export interface ProfilePrivacySettings {
  showOnLeaderboard: boolean;
  showTargetTrack: boolean;
  showStreakBadge: boolean;
}

export interface SessionUserDto {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  fullName: string;
  nickname: string;
  email: string;
  bio: string;
  role: UserRole;
  status: UserStatus;
  permissions: AdminPermissions;
  targetTrack: string;
  avatarUrl: string;
  avatarCrop: AvatarCropSettings;
  bannerUrl: string;
  preferredTheme: "light" | "dark";
  preferredAccent: string;
  privacy: ProfilePrivacySettings;
  registeredAt: number;
  lastLoginAt: number;
  attemptsCount: number;
  averagePct: number;
  bestPct: number;
}

export type BackgroundMode =
  | "static"
  | "slideshow"
  | "gradient"
  | "cosmic"
  | "particles"
  | "solid"
  | "three-3d";

export type BackgroundTransition = "crossfade" | "fade" | "slide" | "none";

export type BackgroundOrderMode = "sequential" | "random" | "manual";

export type MediaCategory = "galaxy" | "hero" | "campus" | "avatar" | "uploaded";

export interface MediaAsset {
  id: string;
  title: string;
  url: string;
  alt: string;
  category: MediaCategory;
  width: number;
  height: number;
  focalX: number;
  focalY: number;
  sizeBytes?: number;
  mimeType?: string;
  uploadedBy?: string;
  createdAt: number;
  assignedSections: string[];
}

export interface BackgroundAppearanceSettings {
  brightness: number; // 40 - 150
  contrast: number; // 50 - 150
  saturation: number; // 30 - 170
  blur: number; // 0 - 20 px
  darkOverlay: number; // 0 - 95 %
  gradientOverlay: number; // 0 - 95 %
  opacity: number; // 10 - 100 %
  scale: number; // 100 - 130 %
  focalX: number; // 0 - 100 %
  focalY: number; // 0 - 100 %
  gradientFrom: string;
  gradientVia: string;
  gradientTo: string;
  solidColor: string;
}

export interface BackgroundScheduleSettings {
  enabled: boolean;
  dayStartHour: number; // e.g., 7
  nightStartHour: number; // e.g., 19
  dayAppearanceOpacity: number;
  nightAppearanceOpacity: number;
}

export interface SectionBackgroundOverride {
  enabled: boolean;
  mode: BackgroundMode;
  imageId: string;
}

export interface BackgroundSettings {
  mode: BackgroundMode;
  activeImageId: string;
  slideshowIds: string[];
  intervalSeconds: number;
  transition: BackgroundTransition;
  orderMode: BackgroundOrderMode;
  appearance: BackgroundAppearanceSettings;
  schedule: BackgroundScheduleSettings;
  sectionOverrides: Record<string, SectionBackgroundOverride>;
}

export type HeroSectionId =
  | "platform"
  | "dashboard"
  | "home"
  | "dtm"
  | "sertifikat"
  | "profile"
  | "tickets"
  | "qurollar"
  | "catalog"
  | "academy-docs"
  | "audiobooks";

export interface HeroBannerConfig {
  id: HeroSectionId;
  badge: string;
  title: string;
  description: string;
  primaryCtaLabel: string;
  imageUrl: string;
  imageAlt: string;
  imageTitle: string;
  imageSubtitle: string;
  focalX: number;
  focalY: number;
  imageScale: number;
  overlayOpacity: number;
  visible: boolean;
}

export type HeroConfigMap = Record<HeroSectionId, HeroBannerConfig>;

export type SiteStyleId =
  | "airy"
  | "danse"
  | "editorial"
  | "obsidian"
  | "aurora"
  | "nordic"
  | "atelier"
  | "kinetic"
  | "botanical"
  | "quantum";

export type DesignPresetId =
  | "cyber-blue"
  | "purple-night"
  | "rgb-spectrum"
  | "emerald"
  | "midnight"
  | "gold"
  | "custom";

export interface DesignSettings {
  siteStyle?: SiteStyleId;
  preset: DesignPresetId;
  primaryRgb: string; // e.g. "#0ea5e9"
  secondaryRgb: string; // e.g. "#7c3aed"
  accentGold: string; // e.g. "#f6c961"
  glowIntensity: number; // 0 - 150
  cardRadiusPx: number; // 12 - 32
  elevationStrength: number; // 0 - 150
  fontScalePct: number; // 90 - 115
  spacingScalePct: number; // 90 - 115
  enableTilt3D: boolean;
}

export interface NavigationItemConfig {
  id: AppView;
  label: string;
  mobileLabel: string;
  visible: boolean;
  order: number;
}

export interface PageMetaConfig {
  id: HeroSectionId;
  title: string;
  subtitle: string;
  enabled: boolean;
  order: number;
}

export interface FeatureFlags {
  academyEnabled: boolean;
  dtmEnabled: boolean;
  sertifikatEnabled: boolean;
  dashboardEnabled: boolean;
  dailyMissionEnabled: boolean;
  leaderboardEnabled: boolean;
  achievementsEnabled: boolean;
  announcementsEnabled: boolean;
  htmlExportEnabled: boolean;
  threeSceneEnabled: boolean;
}

export interface CmsContentMap {
  siteBrandTitle: string;
  siteBrandSubtitle: string;
  announcementBanner: string;
  footerSummary: string;
  footerCreator: string;
  academyDescription: string;
  dtmDescription: string;
  sertifikatDescription: string;
  dailyMissionHeading: string;
}

export interface PlatformConfigSnapshot {
  version: number;
  updatedAt: number;
  updatedBy: string;
  note: string;
  design: DesignSettings;
  background: BackgroundSettings;
  heroes: HeroConfigMap;
  navigation: NavigationItemConfig[];
  pages: PageMetaConfig[];
  features: FeatureFlags;
  content: CmsContentMap;
}

export interface PlatformConfigState {
  published: PlatformConfigSnapshot;
  draft: PlatformConfigSnapshot;
  previousSnapshots: PlatformConfigSnapshot[];
}

export interface AuditLogEntry {
  id: string;
  timestamp: number;
  actorId: string;
  actorUsername: string;
  actorRole: UserRole;
  action: string;
  target: string;
  summary: string;
}

export interface StoredAttemptSummary {
  id: string;
  userId: string;
  username: string;
  title: string;
  kind: string;
  percentage: number;
  score: number;
  maxScore: number;
  elapsedSeconds: number;
  completedAt: number;
}

export interface PlatformAnalyticsSummary {
  totalUsers: number;
  activeUsers: number;
  adminCount: number;
  totalAttempts: number;
  averagePercentage: number;
  totalStudyMinutes: number;
  mediaCount: number;
  auditCount: number;
  recentAttempts: StoredAttemptSummary[];
  attempts?: StoredAttemptSummary[];
  byKind: Array<{ kind: string; count: number; avgPct: number }>;
}

export interface ScheduledClassItem {
  id: string;
  title: string;
  subject: string;
  dateKey: string; // YYYY-MM-DD in Asia/Tashkent
  startTime: string; // HH:MM
  durationMinutes: number;
  description: string;
  targetView: AppView;
  published: boolean;
  createdBy: string;
  createdAt: number;
  updatedAt: number;
}

export interface ScheduledClassInput {
  title: string;
  subject: string;
  dateKey: string;
  startTime: string;
  durationMinutes: number;
  description?: string;
  targetView: AppView;
  published?: boolean;
}

export type CommunityTopic =
  | "umumiy"
  | "akademik"
  | "dtm"
  | "sertifikat"
  | "maslahat";

export interface CommunityReply {
  id: string;
  authorId: string;
  authorName: string;
  authorUsername: string;
  authorRole: UserRole;
  content: string;
  createdAt: number;
}

export interface CommunityPost {
  id: string;
  topic: CommunityTopic;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  authorUsername: string;
  authorRole: UserRole;
  authorAvatarUrl?: string;
  likedByIds: string[];
  replies: CommunityReply[];
  createdAt: number;
  updatedAt: number;
}

export interface CreateCommunityPostInput {
  topic: CommunityTopic;
  title: string;
  content: string;
  authorName?: string;
}
