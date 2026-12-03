import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type {
  AdminPermissions,
  AuditLogEntry,
  CommunityPost,
  CommunityReply,
  CommunityTopic,
  CreateCommunityPostInput,
  MediaAsset,
  MediaCategory,
  PlatformAnalyticsSummary,
  PlatformConfigSnapshot,
  PlatformConfigState,
  ProfilePrivacySettings,
  ScheduledClassInput,
  ScheduledClassItem,
  SessionUserDto,
  StoredAttemptSummary,
  UserRole,
  UserStatus,
} from "../src/types/platform.ts";
import {
  applyDraftPatch,
  BUILTIN_MEDIA_ASSETS,
  createDefaultAdminPermissions,
  createDefaultPlatformConfigState,
  createDefaultUserPermissions,
  createFullPermissions,
  hasAdminPermission,
  isSafeMediaOrHttpUrl,
  publishDraftSnapshot,
  restoreVersionSnapshot,
} from "../src/utils/platformConfig.ts";
import {
  sortClassesChronologically,
  validateScheduledClassInput,
} from "../src/utils/upcomingClasses.ts";

export interface StoredUserRecord {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  fullName: string;
  nickname: string;
  email: string;
  bio: string;
  passwordHash: string;
  role: UserRole;
  status: UserStatus;
  permissions: AdminPermissions;
  targetTrack: string;
  avatarUrl: string;
  avatarCrop: {
    zoom: number;
    offsetX: number;
    offsetY: number;
  };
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

export interface PersistedPlatformStore {
  version: number;
  ownerClaimed: boolean;
  users: StoredUserRecord[];
  config: PlatformConfigState;
  uploadedMedia: MediaAsset[];
  attempts: StoredAttemptSummary[];
  auditLogs: AuditLogEntry[];
  scheduledClasses: ScheduledClassItem[];
  communityPosts: CommunityPost[];
}

export const MAX_UPLOAD_BYTES = 3 * 1024 * 1024; // 3 MB

export function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase().replace(/^@+/, "");
}

export function isValidUsername(username: string): boolean {
  return /^[a-z0-9_.-]{3,32}$/.test(username);
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  if (!password || !storedHash || !storedHash.includes(":")) return false;
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  try {
    const keyBuf = Buffer.from(keyHex, "hex");
    const derived = crypto.scryptSync(password, salt, 64);
    if (keyBuf.length !== derived.length) return false;
    return crypto.timingSafeEqual(keyBuf, derived);
  } catch {
    return false;
  }
}

export function detectImageMagicBytes(
  buf: Buffer
): { ok: true; ext: "jpg" | "png" | "webp" | "gif"; mimeType: string } | { ok: false; error: string } {
  if (!Buffer.isBuffer(buf) || buf.length < 12) {
    return { ok: false, error: "Fayl hajmi juda kichik yoki noto‘g‘ri format." };
  }
  if (buf.length > MAX_UPLOAD_BYTES) {
    return { ok: false, error: "Rasm hajmi 3 MB dan oshmasligi kerak." };
  }

  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { ok: true, ext: "jpg", mimeType: "image/jpeg" };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return { ok: true, ext: "png", mimeType: "image/png" };
  }

  // GIF: GIF87a / GIF89a
  if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38) {
    return { ok: true, ext: "gif", mimeType: "image/gif" };
  }

  // WebP: RIFF....WEBP
  if (
    buf[0] === 0x52 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x46 &&
    buf[8] === 0x57 &&
    buf[9] === 0x45 &&
    buf[10] === 0x42 &&
    buf[11] === 0x50
  ) {
    return { ok: true, ext: "webp", mimeType: "image/webp" };
  }

  return {
    ok: false,
    error: "Faqat haqiqiy JPEG, PNG, WebP yoki GIF rasmlariga ruxsat beriladi.",
  };
}

export function sanitizeText(raw: unknown, maxLen: number, fallback = ""): string {
  if (typeof raw !== "string") return fallback;
  return raw
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLen);
}

export function toSessionUserDto(user: StoredUserRecord): SessionUserDto {
  return {
    id: user.id,
    username: user.username,
    firstName: user.firstName,
    lastName: user.lastName,
    fullName: user.fullName,
    nickname: user.nickname,
    email: user.email,
    bio: user.bio,
    role: user.role,
    status: user.status,
    permissions:
      user.role === "OWNER" ? createFullPermissions() : { ...user.permissions },
    targetTrack: user.targetTrack,
    avatarUrl: user.avatarUrl,
    avatarCrop: { ...user.avatarCrop },
    bannerUrl: user.bannerUrl,
    preferredTheme: user.preferredTheme,
    preferredAccent: user.preferredAccent,
    privacy: { ...user.privacy },
    registeredAt: user.registeredAt,
    lastLoginAt: user.lastLoginAt,
    attemptsCount: user.attemptsCount,
    averagePct: user.averagePct,
    bestPct: user.bestPct,
  };
}

export class PlatformAuthStore {
  private readonly dataDir: string;
  private readonly storePath: string;
  private readonly uploadsDir: string;
  private readonly secretPath: string;
  private sessionSecret: string;
  private store: PersistedPlatformStore;

  constructor(options?: { dataDir?: string; bootstrapOwnerPassword?: string; sessionSecret?: string }) {
    this.dataDir = path.resolve(options?.dataDir ?? path.join(process.cwd(), ".data"));
    this.storePath = path.join(this.dataDir, "platform-store.json");
    this.uploadsDir = path.join(this.dataDir, "uploads");
    this.secretPath = path.join(this.dataDir, ".session-secret");

    fs.mkdirSync(this.dataDir, { recursive: true });
    fs.mkdirSync(this.uploadsDir, { recursive: true });

    this.sessionSecret = this.resolveSessionSecret(options?.sessionSecret);
    this.store = this.loadOrInitStore();
    this.ensureAlphaOwnerInvariants(
      options?.bootstrapOwnerPassword ?? process.env.OWNER_BOOTSTRAP_PASSWORD
    );
  }

  private resolveSessionSecret(envSecret?: string): string {
    const provided = (envSecret ?? process.env.AUTH_SESSION_SECRET ?? "").trim();
    if (provided.length >= 24) return provided;
    try {
      if (fs.existsSync(this.secretPath)) {
        const stored = fs.readFileSync(this.secretPath, "utf8").trim();
        if (stored.length >= 32) return stored;
      }
    } catch {
      // regenerate
    }
    const generated = crypto.randomBytes(48).toString("hex");
    try {
      fs.writeFileSync(this.secretPath, generated, { mode: 0o600 });
    } catch {
      // ignore if read-only
    }
    return generated;
  }

  private loadOrInitStore(): PersistedPlatformStore {
    try {
      if (fs.existsSync(this.storePath)) {
        const raw = fs.readFileSync(this.storePath, "utf8");
        const parsed = JSON.parse(raw) as Partial<PersistedPlatformStore>;
        if (parsed && Array.isArray(parsed.users) && parsed.config) {
          if (parsed.config.published?.design && !parsed.config.published.design.siteStyle) {
            parsed.config.published.design.siteStyle = "airy";
          }
          if (parsed.config.draft?.design && !parsed.config.draft.design.siteStyle) {
            parsed.config.draft.design.siteStyle = "airy";
          }
          return {
            version: parsed.version ?? 1,
            ownerClaimed: Boolean(parsed.ownerClaimed),
            users: parsed.users,
            config: parsed.config,
            uploadedMedia: Array.isArray(parsed.uploadedMedia) ? parsed.uploadedMedia : [],
            attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
            auditLogs: Array.isArray(parsed.auditLogs) ? parsed.auditLogs : [],
            scheduledClasses: Array.isArray(parsed.scheduledClasses) ? parsed.scheduledClasses : [],
            communityPosts: Array.isArray(parsed.communityPosts) ? parsed.communityPosts : [],
          };
        }
      }
    } catch (err) {
      console.error("Failed to read platform-store.json, creating fresh store:", err);
    }

    return {
      version: 1,
      ownerClaimed: false,
      users: [],
      config: createDefaultPlatformConfigState(),
      uploadedMedia: [],
      attempts: [],
      auditLogs: [],
      scheduledClasses: [],
      communityPosts: [],
    };
  }

  private save(): void {
    const tmp = `${this.storePath}.${crypto.randomUUID()}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(this.store, null, 2), "utf8");
    fs.renameSync(tmp, this.storePath);
  }

  private createAlphaShellRecord(passwordHash: string): StoredUserRecord {
    const now = Date.now();
    return {
      id: "owner-alpha",
      username: "alpha",
      firstName: "Alpha",
      lastName: "Boshqaruvchi",
      fullName: "Alpha",
      nickname: "Alpha",
      email: "alphavortexgg@gmail.com",
      bio: "O‘quv Platforma asosiy boshqaruvchisi.",
      passwordHash,
      role: "OWNER",
      status: "active",
      permissions: createFullPermissions(),
      targetTrack: "Akademik Modullar",
      avatarUrl: "/src/assets/images/profil_cabinet_hero_1795416140253.jpg",
      avatarCrop: { zoom: 1, offsetX: 0, offsetY: 0 },
      bannerUrl: "/src/assets/images/airly_campus_atrium_bg_1795686044334.jpg",
      preferredTheme: "dark",
      preferredAccent: "gold",
      privacy: {
        showOnLeaderboard: true,
        showTargetTrack: true,
        showStreakBadge: true,
      },
      registeredAt: now,
      lastLoginAt: 0,
      attemptsCount: 0,
      averagePct: 0,
      bestPct: 0,
    };
  }

  private ensureAlphaOwnerInvariants(bootstrapPassword?: string): void {
    let changed = false;
    let alpha = this.store.users.find((u) => normalizeUsername(u.username) === "alpha");

    if (alpha) {
      if (alpha.role !== "OWNER" || alpha.status !== "active") {
        alpha.role = "OWNER";
        alpha.status = "active";
        alpha.permissions = createFullPermissions();
        changed = true;
      }
      if (alpha.fullName === "Alpha · Platform Owner") {
        alpha.fullName = "Alpha";
        alpha.lastName = "Boshqaruvchi";
        changed = true;
      }
      if (alpha.passwordHash && !this.store.ownerClaimed) {
        this.store.ownerClaimed = true;
        changed = true;
      }
    }

    const cleanBootPw = typeof bootstrapPassword === "string" ? bootstrapPassword.trim() : "";
    if (cleanBootPw.length >= 6) {
      const hash = hashPassword(cleanBootPw);
      if (!alpha) {
        alpha = this.createAlphaShellRecord(hash);
        this.store.users.unshift(alpha);
      } else if (!this.store.ownerClaimed || !alpha.passwordHash) {
        alpha.passwordHash = hash;
      }
      this.store.ownerClaimed = true;
      changed = true;
    }

    if (changed) {
      this.save();
    }
  }

  public needsOwnerSetup(): boolean {
    const alpha = this.store.users.find((u) => normalizeUsername(u.username) === "alpha");
    return !this.store.ownerClaimed || !alpha || !alpha.passwordHash;
  }

  public appendAuditLog(
    actor: { id: string; username: string; role: UserRole },
    action: string,
    target: string,
    summary: string
  ): void {
    const entry: AuditLogEntry = {
      id: `audit-${crypto.randomUUID()}`,
      timestamp: Date.now(),
      actorId: actor.id,
      actorUsername: actor.username,
      actorRole: actor.role,
      action,
      target,
      summary: sanitizeText(summary, 280),
    };
    this.store.auditLogs = [entry, ...this.store.auditLogs].slice(0, 300);
    this.save();
  }

  public signSessionToken(userId: string): string {
    const issuedAt = Date.now();
    const exp = issuedAt + 7 * 24 * 60 * 60 * 1000; // 7 days
    const payload = Buffer.from(JSON.stringify({ uid: userId, iat: issuedAt, exp })).toString(
      "base64url"
    );
    const sig = crypto
      .createHmac("sha256", this.sessionSecret)
      .update(payload)
      .digest("base64url");
    return `${payload}.${sig}`;
  }

  public verifySessionToken(token: string | undefined | null): StoredUserRecord | null {
    if (!token || !token.includes(".")) return null;
    const [payload, sig] = token.split(".");
    if (!payload || !sig) return null;
    const expectedSig = crypto
      .createHmac("sha256", this.sessionSecret)
      .update(payload)
      .digest("base64url");
    const sigBuf = Buffer.from(sig);
    const expectedBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
      return null;
    }
    try {
      const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
        uid?: string;
        exp?: number;
      };
      if (!parsed.uid || typeof parsed.exp !== "number" || Date.now() > parsed.exp) {
        return null;
      }
      const user = this.store.users.find((u) => u.id === parsed.uid);
      if (!user || user.status !== "active") return null;
      return user;
    } catch {
      return null;
    }
  }

  public bootstrapOwner(input: {
    password: string;
    fullName?: string;
    email?: string;
  }): { ok: true; user: SessionUserDto; token: string } | { ok: false; error: string; status: number } {
    if (!this.needsOwnerSetup()) {
      return {
        ok: false,
        status: 409,
        error: "OWNER (@alpha) hisobi allaqachon faollashtirilgan.",
      };
    }
    const pw = (input.password ?? "").trim();
    if (pw.length < 6 || pw.length > 128) {
      return {
        ok: false,
        status: 400,
        error: "Parol kamida 6 ta belgidan iborat bo‘lishi kerak.",
      };
    }
    const cleanFullName = sanitizeText(input.fullName, 80, "Alpha");
    const parts = cleanFullName.split(/\s+/);
    const firstName = parts[0] || "Alpha";
    const lastName = parts.slice(1).join(" ") || "Boshqaruvchi";
    const cleanEmail = sanitizeText(input.email, 140, "alphavortexgg@gmail.com");

    let alpha = this.store.users.find((u) => normalizeUsername(u.username) === "alpha");
    const hash = hashPassword(pw);
    if (!alpha) {
      alpha = this.createAlphaShellRecord(hash);
      this.store.users.unshift(alpha);
    } else {
      alpha.passwordHash = hash;
      alpha.role = "OWNER";
      alpha.status = "active";
      alpha.permissions = createFullPermissions();
    }
    alpha.fullName = cleanFullName;
    alpha.firstName = firstName;
    alpha.lastName = lastName;
    alpha.email = cleanEmail;
    alpha.lastLoginAt = Date.now();

    this.store.ownerClaimed = true;
    this.save();
    this.appendAuditLog(
      { id: alpha.id, username: alpha.username, role: alpha.role },
      "owner.bootstrap",
      "alpha",
      "Platforma OWNER (@alpha) hisobi xavfsiz tarzda faollashtirildi"
    );

    return {
      ok: true,
      user: toSessionUserDto(alpha),
      token: this.signSessionToken(alpha.id),
    };
  }

  public registerUser(input: {
    username: string;
    password: string;
    fullName?: string;
    targetTrack?: string;
    email?: string;
  }): { ok: true; user: SessionUserDto; token: string } | { ok: false; error: string; status: number } {
    const username = normalizeUsername(input.username ?? "");
    if (!isValidUsername(username)) {
      return {
        ok: false,
        status: 400,
        error: "Login 3–32 ta lotin harfi, raqam yoki _ . - belgilaridan iborat bo‘lishi kerak.",
      };
    }
    if (username === "alpha") {
      return {
        ok: false,
        status: 403,
        error: "@alpha logini tizim egasi uchun band qilingan.",
      };
    }
    const existing = this.store.users.find((u) => normalizeUsername(u.username) === username);
    if (existing) {
      return {
        ok: false,
        status: 409,
        error: "Bu login band. Iltimos, boshqa login tanlang.",
      };
    }
    const password = (input.password ?? "").trim();
    if (password.length < 4 || password.length > 128) {
      return {
        ok: false,
        status: 400,
        error: "Parol kamida 4 ta belgidan iborat bo‘lishi kerak.",
      };
    }

    const cleanFullName = sanitizeText(input.fullName, 80) || username;
    const parts = cleanFullName.split(/\s+/);
    const now = Date.now();
    const user: StoredUserRecord = {
      id: `user-${crypto.randomUUID()}`,
      username,
      firstName: parts[0] || username,
      lastName: parts.slice(1).join(" "),
      fullName: cleanFullName,
      nickname: parts[0] || username,
      email: sanitizeText(input.email, 140),
      bio: "",
      passwordHash: hashPassword(password),
      role: "USER",
      status: "active",
      permissions: createDefaultUserPermissions(),
      targetTrack: sanitizeText(input.targetTrack, 90, "Akademik Modullar"),
      avatarUrl: "",
      avatarCrop: { zoom: 1, offsetX: 0, offsetY: 0 },
      bannerUrl: "/src/assets/images/airly_campus_atrium_bg_1795686044334.jpg",
      preferredTheme: "dark",
      preferredAccent: "gold",
      privacy: {
        showOnLeaderboard: true,
        showTargetTrack: true,
        showStreakBadge: true,
      },
      registeredAt: now,
      lastLoginAt: now,
      attemptsCount: 0,
      averagePct: 0,
      bestPct: 0,
    };

    this.store.users.push(user);
    this.save();
    this.appendAuditLog(
      { id: user.id, username: user.username, role: user.role },
      "auth.register",
      user.username,
      `Yangi foydalanuvchi ro‘yxatdan o‘tdi: @${user.username}`
    );

    return {
      ok: true,
      user: toSessionUserDto(user),
      token: this.signSessionToken(user.id),
    };
  }

  public loginUser(input: {
    username: string;
    password: string;
  }): { ok: true; user: SessionUserDto; token: string } | { ok: false; error: string; status: number } {
    const username = normalizeUsername(input.username ?? "");
    const password = input.password ?? "";
    const user = this.store.users.find((u) => normalizeUsername(u.username) === username);

    if (username === "alpha" && this.needsOwnerSetup()) {
      return {
        ok: false,
        status: 428,
        error: "OWNER (@alpha) hisobi uchun dastlabki parol hali o‘rnatilmagan. Pastdagi bir martalik sozlash formasi orqali o‘rnating.",
      };
    }

    if (!user || !verifyPassword(password, user.passwordHash)) {
      return {
        ok: false,
        status: 401,
        error: "Login yoki parol noto‘g‘ri.",
      };
    }

    if (user.status !== "active") {
      return {
        ok: false,
        status: 403,
        error: "Ushbu hisob vaqtincha bloklangan.",
      };
    }

    user.lastLoginAt = Date.now();
    this.save();
    this.appendAuditLog(
      { id: user.id, username: user.username, role: user.role },
      "auth.login",
      user.username,
      `@${user.username} (${user.role}) tizimga kirdi`
    );

    return {
      ok: true,
      user: toSessionUserDto(user),
      token: this.signSessionToken(user.id),
    };
  }

  public syncGoogleUser(input: {
    uid: string;
    email: string;
    fullName: string;
  }): { user: SessionUserDto; token: string } {
    const cleanEmail = sanitizeText(input.email, 140).toLowerCase();
    const cleanName = sanitizeText(input.fullName, 80, "Talaba");
    const derivedLogin = normalizeUsername(cleanEmail.split("@")[0] || `student_${input.uid.slice(0, 6)}`);

    let user = this.store.users.find(
      (u) => u.email.toLowerCase() === cleanEmail || u.id === `google-${input.uid}`
    );

    if (!user && cleanEmail === "alphavortexgg@gmail.com") {
      user = this.store.users.find((u) => u.username === "alpha");
    }

    const now = Date.now();
    if (!user) {
      const uniqueLogin = this.store.users.some((u) => u.username === derivedLogin)
        ? `${derivedLogin.slice(0, 20)}_${input.uid.slice(0, 4).toLowerCase()}`
        : derivedLogin;
      const parts = cleanName.split(/\s+/);
      user = {
        id: `google-${input.uid}`,
        username: isValidUsername(uniqueLogin) ? uniqueLogin : `user_${now}`,
        firstName: parts[0] || cleanName,
        lastName: parts.slice(1).join(" "),
        fullName: cleanName,
        nickname: parts[0] || cleanName,
        email: cleanEmail,
        bio: "",
        passwordHash: "",
        role: "USER",
        status: "active",
        permissions: createDefaultUserPermissions(),
        targetTrack: "Akademik Modullar",
        avatarUrl: "",
        avatarCrop: { zoom: 1, offsetX: 0, offsetY: 0 },
        bannerUrl: "/src/assets/images/airly_campus_atrium_bg_1795686044334.jpg",
        preferredTheme: "dark",
        preferredAccent: "gold",
        privacy: {
          showOnLeaderboard: true,
          showTargetTrack: true,
          showStreakBadge: true,
        },
        registeredAt: now,
        lastLoginAt: now,
        attemptsCount: 0,
        averagePct: 0,
        bestPct: 0,
      };
      this.store.users.push(user);
    } else {
      user.lastLoginAt = now;
      if (!user.email && cleanEmail) user.email = cleanEmail;
    }
    this.save();

    return {
      user: toSessionUserDto(user),
      token: this.signSessionToken(user.id),
    };
  }

  public updateOwnProfile(
    userId: string,
    patch: {
      firstName?: string;
      lastName?: string;
      fullName?: string;
      nickname?: string;
      username?: string;
      email?: string;
      bio?: string;
      targetTrack?: string;
      avatarUrl?: string;
      avatarCrop?: { zoom: number; offsetX: number; offsetY: number };
      bannerUrl?: string;
      preferredTheme?: "light" | "dark";
      preferredAccent?: string;
      privacy?: Partial<ProfilePrivacySettings>;
    }
  ): { ok: true; user: SessionUserDto } | { ok: false; error: string; status: number } {
    const user = this.store.users.find((u) => u.id === userId);
    if (!user) return { ok: false, status: 404, error: "Foydalanuvchi topilmadi." };

    if (typeof patch.username === "string") {
      const nextUsername = normalizeUsername(patch.username);
      if (user.role === "OWNER" && nextUsername !== "alpha") {
        return {
          ok: false,
          status: 400,
          error: "OWNER hisobi uchun @alpha logini o‘zgarmas hisoblanadi.",
        };
      }
      if (!isValidUsername(nextUsername)) {
        return {
          ok: false,
          status: 400,
          error: "Login kamida 3 ta lotin harfi/raqamdan iborat bo‘lishi kerak.",
        };
      }
      const conflict = this.store.users.find(
        (u) => u.id !== user.id && normalizeUsername(u.username) === nextUsername
      );
      if (conflict) {
        return { ok: false, status: 409, error: "Ushbu login allaqachon band." };
      }
      user.username = nextUsername;
    }

    if (typeof patch.firstName === "string") {
      user.firstName = sanitizeText(patch.firstName, 40, user.firstName);
    }
    if (typeof patch.lastName === "string") {
      user.lastName = sanitizeText(patch.lastName, 40);
    }
    if (typeof patch.fullName === "string") {
      const fn = sanitizeText(patch.fullName, 80);
      if (fn.length >= 2) user.fullName = fn;
    } else if (typeof patch.firstName === "string" || typeof patch.lastName === "string") {
      user.fullName = `${user.firstName} ${user.lastName}`.trim() || user.username;
    }
    if (typeof patch.nickname === "string") {
      user.nickname = sanitizeText(patch.nickname, 40);
    }
    if (typeof patch.email === "string") {
      user.email = sanitizeText(patch.email, 140);
    }
    if (typeof patch.bio === "string") {
      user.bio = sanitizeText(patch.bio, 360);
    }
    if (typeof patch.targetTrack === "string") {
      user.targetTrack = sanitizeText(patch.targetTrack, 90, user.targetTrack);
    }
    if (typeof patch.avatarUrl === "string") {
      if (patch.avatarUrl === "" || isSafeMediaOrHttpUrl(patch.avatarUrl)) {
        user.avatarUrl = patch.avatarUrl;
      }
    }
    if (patch.avatarCrop) {
      user.avatarCrop = {
        zoom: Math.max(1, Math.min(2.4, Number(patch.avatarCrop.zoom) || 1)),
        offsetX: Math.max(-50, Math.min(50, Number(patch.avatarCrop.offsetX) || 0)),
        offsetY: Math.max(-50, Math.min(50, Number(patch.avatarCrop.offsetY) || 0)),
      };
    }
    if (typeof patch.bannerUrl === "string") {
      if (patch.bannerUrl === "" || isSafeMediaOrHttpUrl(patch.bannerUrl)) {
        user.bannerUrl = patch.bannerUrl;
      }
    }
    if (patch.preferredTheme === "light" || patch.preferredTheme === "dark") {
      user.preferredTheme = patch.preferredTheme;
    }
    if (typeof patch.preferredAccent === "string") {
      user.preferredAccent = sanitizeText(patch.preferredAccent, 24, user.preferredAccent);
    }
    if (patch.privacy) {
      user.privacy = {
        showOnLeaderboard:
          typeof patch.privacy.showOnLeaderboard === "boolean"
            ? patch.privacy.showOnLeaderboard
            : user.privacy.showOnLeaderboard,
        showTargetTrack:
          typeof patch.privacy.showTargetTrack === "boolean"
            ? patch.privacy.showTargetTrack
            : user.privacy.showTargetTrack,
        showStreakBadge:
          typeof patch.privacy.showStreakBadge === "boolean"
            ? patch.privacy.showStreakBadge
            : user.privacy.showStreakBadge,
      };
    }

    this.save();
    this.appendAuditLog(
      { id: user.id, username: user.username, role: user.role },
      "profile.update",
      user.username,
      `@${user.username} profil ma’lumotlarini yangiladi`
    );

    return { ok: true, user: toSessionUserDto(user) };
  }

  public changeOwnPassword(
    userId: string,
    currentPassword: string,
    newPassword: string
  ): { ok: true } | { ok: false; error: string; status: number } {
    const user = this.store.users.find((u) => u.id === userId);
    if (!user) return { ok: false, status: 404, error: "Foydalanuvchi topilmadi." };

    if (user.passwordHash && !verifyPassword(currentPassword, user.passwordHash)) {
      return { ok: false, status: 401, error: "Joriy parol noto‘g‘ri." };
    }
    const cleanNew = (newPassword ?? "").trim();
    if (cleanNew.length < 6 || cleanNew.length > 128) {
      return {
        ok: false,
        status: 400,
        error: "Yangi parol kamida 6 ta belgidan iborat bo‘lishi kerak.",
      };
    }
    user.passwordHash = hashPassword(cleanNew);
    this.save();
    this.appendAuditLog(
      { id: user.id, username: user.username, role: user.role },
      "security.password_change",
      user.username,
      `@${user.username} hisob parolini yangiladi`
    );
    return { ok: true };
  }

  public getPublicPublishedConfig(): PlatformConfigSnapshot {
    return this.store.config.published;
  }

  public getFullConfigState(): PlatformConfigState {
    return this.store.config;
  }

  public patchDraftConfig(
    actor: StoredUserRecord,
    patch: Partial<
      Pick<
        PlatformConfigSnapshot,
        "design" | "background" | "heroes" | "navigation" | "pages" | "features" | "content" | "note"
      >
    >
  ): PlatformConfigState {
    this.store.config = applyDraftPatch(this.store.config, patch, actor.username);
    this.save();
    this.appendAuditLog(
      { id: actor.id, username: actor.username, role: actor.role },
      "config.draft_update",
      "platform_config",
      `Qoralama konfiguratsiya yangilandi: ${Object.keys(patch).join(", ")}`
    );
    return this.store.config;
  }

  public publishConfig(
    actor: StoredUserRecord,
    note?: string
  ): PlatformConfigState {
    this.store.config = publishDraftSnapshot(this.store.config, actor.username, note);
    this.save();
    this.appendAuditLog(
      { id: actor.id, username: actor.username, role: actor.role },
      "config.publish",
      `v${this.store.config.published.version}`,
      `Konfiguratsiya v${this.store.config.published.version} nashr qilindi`
    );
    return this.store.config;
  }

  public restoreConfigVersion(
    actor: StoredUserRecord,
    targetVersion: number
  ): PlatformConfigState {
    this.store.config = restoreVersionSnapshot(
      this.store.config,
      targetVersion,
      actor.username
    );
    this.save();
    this.appendAuditLog(
      { id: actor.id, username: actor.username, role: actor.role },
      "config.restore",
      `v${targetVersion}`,
      `Oldingi v${targetVersion} versiya qayta tiklandi`
    );
    return this.store.config;
  }

  public listAllMedia(): MediaAsset[] {
    return [...this.store.uploadedMedia, ...BUILTIN_MEDIA_ASSETS];
  }

  public uploadMediaBuffer(
    actor: StoredUserRecord,
    params: {
      buffer: Buffer;
      title?: string;
      alt?: string;
      category?: MediaCategory;
    }
  ): { ok: true; asset: MediaAsset } | { ok: false; error: string; status: number } {
    const check = detectImageMagicBytes(params.buffer);
    if (!check.ok) {
      return { ok: false, status: 400, error: check.error };
    }
    const fileId = crypto.randomUUID();
    const safeFileName = `${fileId}.${check.ext}`;
    const destPath = path.resolve(this.uploadsDir, safeFileName);
    if (!destPath.startsWith(this.uploadsDir + path.sep)) {
      return { ok: false, status: 400, error: "Noto‘g‘ri fayl yo‘li." };
    }

    fs.writeFileSync(destPath, params.buffer);
    const asset: MediaAsset = {
      id: `upload-${fileId}`,
      title: sanitizeText(params.title, 90, `Yuklangan rasm`),
      url: `/api/media/file/${safeFileName}`,
      alt: sanitizeText(params.alt, 140, "Platforma media rasmi"),
      category: params.category ?? "uploaded",
      width: 1600,
      height: 900,
      focalX: 50,
      focalY: 50,
      sizeBytes: params.buffer.length,
      mimeType: check.mimeType,
      uploadedBy: actor.username,
      createdAt: Date.now(),
      assignedSections: [],
    };
    this.store.uploadedMedia = [asset, ...this.store.uploadedMedia];
    this.save();
    this.appendAuditLog(
      { id: actor.id, username: actor.username, role: actor.role },
      "media.upload",
      asset.id,
      `Yangi rasm yuklandi: ${asset.title} (${Math.round(params.buffer.length / 1024)} KB)`
    );
    return { ok: true, asset };
  }

  public deleteUploadedMedia(
    actor: StoredUserRecord,
    assetId: string
  ): { ok: true } | { ok: false; error: string; status: number } {
    const target = this.store.uploadedMedia.find((m) => m.id === assetId);
    if (!target) {
      return {
        ok: false,
        status: 404,
        error: "Faqat yuklangan rasmlarni o‘chirish mumkin (standart rasmlar o‘chirilmaydi).",
      };
    }
    const fileName = path.basename(target.url);
    const resolved = path.resolve(this.uploadsDir, fileName);
    if (resolved.startsWith(this.uploadsDir + path.sep) && fs.existsSync(resolved)) {
      try {
        fs.unlinkSync(resolved);
      } catch {
        // ignore fs unlink issue
      }
    }
    this.store.uploadedMedia = this.store.uploadedMedia.filter((m) => m.id !== assetId);
    this.save();
    this.appendAuditLog(
      { id: actor.id, username: actor.username, role: actor.role },
      "media.delete",
      assetId,
      `Yuklangan rasm o‘chirildi: ${target.title}`
    );
    return { ok: true };
  }

  public resolveUploadedFilePath(rawFileName: string): string | null {
    const clean = path.basename(rawFileName);
    if (!/^[a-zA-Z0-9_-]+\.(jpg|png|webp|gif)$/.test(clean)) return null;
    const resolved = path.resolve(this.uploadsDir, clean);
    if (!resolved.startsWith(this.uploadsDir + path.sep)) return null;
    if (!fs.existsSync(resolved)) return null;
    return resolved;
  }

  public listUsersForAdmin(): SessionUserDto[] {
    return this.store.users.map(toSessionUserDto);
  }

  public updateUserByAdmin(
    actor: StoredUserRecord,
    targetUserId: string,
    patch: {
      role?: UserRole;
      status?: UserStatus;
      permissions?: Partial<AdminPermissions>;
    }
  ): { ok: true; user: SessionUserDto } | { ok: false; error: string; status: number } {
    const target = this.store.users.find((u) => u.id === targetUserId);
    if (!target) return { ok: false, status: 404, error: "Foydalanuvchi topilmadi." };

    if (target.role === "OWNER" || normalizeUsername(target.username) === "alpha") {
      return {
        ok: false,
        status: 403,
        error: "OWNER (@alpha) hisobini o‘chirish, muzlatish yoki darajasini tushirish qat’iyan taqiqlangan.",
      };
    }

    if (patch.role !== undefined) {
      if (!hasAdminPermission(actor, "manage_admins")) {
        return { ok: false, status: 403, error: "Administrator tayinlash huquqingiz yo‘q." };
      }
      if (patch.role === "OWNER") {
        return {
          ok: false,
          status: 403,
          error: "OWNER roli faqat @alpha egasiga tegishli bo‘lishi mumkin.",
        };
      }
      if (patch.role === "ADMIN" && target.role !== "ADMIN") {
        target.role = "ADMIN";
        target.permissions = createDefaultAdminPermissions();
      } else if (patch.role === "USER") {
        target.role = "USER";
        target.permissions = createDefaultUserPermissions();
      }
    }

    if (patch.status !== undefined) {
      if (!hasAdminPermission(actor, "manage_users")) {
        return { ok: false, status: 403, error: "Foydalanuvchi holatini o‘zgartirish huquqingiz yo‘q." };
      }
      target.status = patch.status === "suspended" ? "suspended" : "active";
    }

    if (patch.permissions && target.role === "ADMIN") {
      if (!hasAdminPermission(actor, "manage_permissions")) {
        return { ok: false, status: 403, error: "Ruxsatlarni tahrirlash huquqingiz yo‘q." };
      }
      target.permissions = {
        ...target.permissions,
        ...patch.permissions,
      };
    }

    this.save();
    this.appendAuditLog(
      { id: actor.id, username: actor.username, role: actor.role },
      "admin.user_update",
      target.username,
      `@${target.username} roli/holati yangilandi (${target.role}, ${target.status})`
    );
    return { ok: true, user: toSessionUserDto(target) };
  }

  public deleteUserByAdmin(
    actor: StoredUserRecord,
    targetUserId: string
  ): { ok: true } | { ok: false; error: string; status: number } {
    const target = this.store.users.find((u) => u.id === targetUserId);
    if (!target) return { ok: false, status: 404, error: "Foydalanuvchi topilmadi." };

    if (target.role === "OWNER" || normalizeUsername(target.username) === "alpha") {
      return {
        ok: false,
        status: 403,
        error: "OWNER (@alpha) hisobini o‘chirish taqiqlangan.",
      };
    }
    if (target.id === actor.id) {
      return { ok: false, status: 400, error: "O‘z hisobingizni o‘chira olmaysiz." };
    }

    this.store.users = this.store.users.filter((u) => u.id !== targetUserId);
    this.save();
    this.appendAuditLog(
      { id: actor.id, username: actor.username, role: actor.role },
      "admin.user_delete",
      target.username,
      `@${target.username} hisobi o‘chirildi`
    );
    return { ok: true };
  }

  public recordAttemptTelemetry(
    user: StoredUserRecord | null,
    payload: {
      id: string;
      title: string;
      kind: string;
      percentage: number;
      score: number;
      maxScore: number;
      elapsedSeconds: number;
      completedAt: number;
    }
  ): void {
    const summary: StoredAttemptSummary = {
      id: sanitizeText(payload.id, 100) || `att-${crypto.randomUUID()}`,
      userId: user?.id ?? "guest",
      username: user?.username ?? "mehmon",
      title: sanitizeText(payload.title, 140, "Test sessiyasi"),
      kind: sanitizeText(payload.kind, 40, "ticket"),
      percentage: Math.max(0, Math.min(100, Number(payload.percentage) || 0)),
      score: Math.max(0, Number(payload.score) || 0),
      maxScore: Math.max(1, Number(payload.maxScore) || 100),
      elapsedSeconds: Math.max(0, Number(payload.elapsedSeconds) || 0),
      completedAt: Number(payload.completedAt) || Date.now(),
    };

    const existingIdx = this.store.attempts.findIndex((a) => a.id === summary.id);
    if (existingIdx >= 0) {
      this.store.attempts[existingIdx] = summary;
    } else {
      this.store.attempts = [summary, ...this.store.attempts].slice(0, 500);
    }

    if (user) {
      const userAttempts = this.store.attempts.filter((a) => a.userId === user.id);
      const count = userAttempts.length;
      const sumPct = userAttempts.reduce((acc, a) => acc + a.percentage, 0);
      const best = userAttempts.reduce((acc, a) => Math.max(acc, a.percentage), 0);
      user.attemptsCount = count;
      user.averagePct = count > 0 ? Math.round(sumPct / count) : 0;
      user.bestPct = Math.round(best);
    }
    this.save();
  }

  public getAnalyticsSummary(): PlatformAnalyticsSummary {
    const attempts = this.store.attempts;
    const totalAttempts = attempts.length;
    const averagePercentage =
      totalAttempts > 0
        ? Math.round(attempts.reduce((s, a) => s + a.percentage, 0) / totalAttempts)
        : 0;
    const totalStudyMinutes = Math.round(
      attempts.reduce((s, a) => s + a.elapsedSeconds, 0) / 60
    );

    const byKindMap = new Map<string, { count: number; sumPct: number }>();
    for (const a of attempts) {
      const prev = byKindMap.get(a.kind) ?? { count: 0, sumPct: 0 };
      prev.count += 1;
      prev.sumPct += a.percentage;
      byKindMap.set(a.kind, prev);
    }

    const byKind = Array.from(byKindMap.entries()).map(([kind, stats]) => ({
      kind,
      count: stats.count,
      avgPct: Math.round(stats.sumPct / stats.count),
    }));

    return {
      totalUsers: this.store.users.length,
      activeUsers: this.store.users.filter((u) => u.status === "active").length,
      adminCount: this.store.users.filter((u) => u.role === "ADMIN" || u.role === "OWNER").length,
      totalAttempts,
      averagePercentage,
      totalStudyMinutes,
      mediaCount: this.listAllMedia().length,
      auditCount: this.store.auditLogs.length,
      recentAttempts: attempts.slice(0, 30),
      attempts: attempts.slice(0, 250),
      byKind,
    };
  }

  public getAuditLogs(): AuditLogEntry[] {
    return this.store.auditLogs;
  }

  public listScheduledClasses(includeUnpublished = false): ScheduledClassItem[] {
    const items = Array.isArray(this.store.scheduledClasses) ? this.store.scheduledClasses : [];
    const filtered = includeUnpublished ? items : items.filter((item) => item.published);
    return sortClassesChronologically(filtered);
  }

  public createScheduledClass(
    actor: StoredUserRecord,
    input: Partial<ScheduledClassInput>
  ): { ok: true; item: ScheduledClassItem } | { ok: false; error: string; status: number } {
    const checked = validateScheduledClassInput(input);
    if (!checked.ok) {
      return { ok: false, status: 400, error: checked.error };
    }
    const now = Date.now();
    const item: ScheduledClassItem = {
      id: `cls-${crypto.randomUUID()}`,
      title: sanitizeText(checked.value.title, 140),
      subject: sanitizeText(checked.value.subject, 90),
      dateKey: checked.value.dateKey,
      startTime: checked.value.startTime,
      durationMinutes: checked.value.durationMinutes,
      description: sanitizeText(checked.value.description, 400),
      targetView: checked.value.targetView,
      published: checked.value.published,
      createdBy: actor.username,
      createdAt: now,
      updatedAt: now,
    };
    this.store.scheduledClasses = sortClassesChronologically([
      ...(this.store.scheduledClasses ?? []),
      item,
    ]);
    this.save();
    this.appendAuditLog(
      { id: actor.id, username: actor.username, role: actor.role },
      "classes.create",
      item.id,
      `Yangi dars jadvali qo‘shildi: ${item.title} (${item.dateKey} ${item.startTime})`
    );
    return { ok: true, item };
  }

  public updateScheduledClass(
    actor: StoredUserRecord,
    classId: string,
    patch: Partial<ScheduledClassInput>
  ): { ok: true; item: ScheduledClassItem } | { ok: false; error: string; status: number } {
    const existing = (this.store.scheduledClasses ?? []).find((c) => c.id === classId);
    if (!existing) {
      return { ok: false, status: 404, error: "Rejalashtirilgan dars topilmadi." };
    }
    const merged: Partial<ScheduledClassInput> = {
      title: patch.title !== undefined ? patch.title : existing.title,
      subject: patch.subject !== undefined ? patch.subject : existing.subject,
      dateKey: patch.dateKey !== undefined ? patch.dateKey : existing.dateKey,
      startTime: patch.startTime !== undefined ? patch.startTime : existing.startTime,
      durationMinutes:
        patch.durationMinutes !== undefined ? patch.durationMinutes : existing.durationMinutes,
      description: patch.description !== undefined ? patch.description : existing.description,
      targetView: patch.targetView !== undefined ? patch.targetView : existing.targetView,
      published: patch.published !== undefined ? patch.published : existing.published,
    };
    const checked = validateScheduledClassInput(merged);
    if (!checked.ok) {
      return { ok: false, status: 400, error: checked.error };
    }
    const updated: ScheduledClassItem = {
      ...existing,
      title: sanitizeText(checked.value.title, 140),
      subject: sanitizeText(checked.value.subject, 90),
      dateKey: checked.value.dateKey,
      startTime: checked.value.startTime,
      durationMinutes: checked.value.durationMinutes,
      description: sanitizeText(checked.value.description, 400),
      targetView: checked.value.targetView,
      published: checked.value.published,
      updatedAt: Date.now(),
    };
    this.store.scheduledClasses = sortClassesChronologically(
      (this.store.scheduledClasses ?? []).map((c) => (c.id === classId ? updated : c))
    );
    this.save();
    this.appendAuditLog(
      { id: actor.id, username: actor.username, role: actor.role },
      "classes.update",
      updated.id,
      `Dars jadvali yangilandi: ${updated.title} (${updated.dateKey} ${updated.startTime})`
    );
    return { ok: true, item: updated };
  }

  public deleteScheduledClass(
    actor: StoredUserRecord,
    classId: string
  ): { ok: true } | { ok: false; error: string; status: number } {
    const target = (this.store.scheduledClasses ?? []).find((c) => c.id === classId);
    if (!target) {
      return { ok: false, status: 404, error: "Dars jadvali topilmadi." };
    }
    this.store.scheduledClasses = (this.store.scheduledClasses ?? []).filter(
      (c) => c.id !== classId
    );
    this.save();
    this.appendAuditLog(
      { id: actor.id, username: actor.username, role: actor.role },
      "classes.delete",
      target.id,
      `Dars jadvali o‘chirildi: ${target.title}`
    );
    return { ok: true };
  }

  public syncAttemptBatch(
    user: StoredUserRecord | null,
    attemptsInput: ReadonlyArray<{
      id?: string;
      title?: string;
      kind?: string;
      percentage?: number;
      score?: number;
      maxScore?: number;
      elapsedSeconds?: number;
      completedAt?: number;
    }>
  ): number {
    const valid = attemptsInput.slice(0, 100);
    let syncedCount = 0;
    for (const payload of valid) {
      const id = sanitizeText(payload.id, 100);
      if (!id) continue;
      const summary: StoredAttemptSummary = {
        id,
        userId: user?.id ?? "guest",
        username: user?.username ?? "mehmon",
        title: sanitizeText(payload.title, 140, "Test sessiyasi"),
        kind: sanitizeText(payload.kind, 40, "ticket"),
        percentage: Math.max(0, Math.min(100, Number(payload.percentage) || 0)),
        score: Math.max(0, Number(payload.score) || 0),
        maxScore: Math.max(1, Number(payload.maxScore) || 100),
        elapsedSeconds: Math.max(0, Number(payload.elapsedSeconds) || 0),
        completedAt: Number(payload.completedAt) || Date.now(),
      };
      const existingIdx = this.store.attempts.findIndex((a) => a.id === summary.id);
      if (existingIdx >= 0) {
        this.store.attempts[existingIdx] = summary;
      } else {
        this.store.attempts = [summary, ...this.store.attempts].slice(0, 500);
      }
      syncedCount++;
    }

    if (user && syncedCount > 0) {
      const userAttempts = this.store.attempts.filter((a) => a.userId === user.id);
      const count = userAttempts.length;
      const sumPct = userAttempts.reduce((acc, a) => acc + a.percentage, 0);
      const best = userAttempts.reduce((acc, a) => Math.max(acc, a.percentage), 0);
      user.attemptsCount = count;
      user.averagePct = count > 0 ? Math.round(sumPct / count) : 0;
      user.bestPct = Math.round(best);
    }
    if (syncedCount > 0) this.save();
    return syncedCount;
  }

  public listCommunityPosts(): CommunityPost[] {
    const posts = Array.isArray(this.store.communityPosts)
      ? this.store.communityPosts
      : [];
    return [...posts].sort((a, b) => b.createdAt - a.createdAt);
  }

  public createCommunityPost(
    user: StoredUserRecord | null,
    input: Partial<CreateCommunityPostInput>
  ): { ok: true; post: CommunityPost } | { ok: false; error: string; status: number } {
    const allowedTopics: readonly CommunityTopic[] = [
      "umumiy",
      "akademik",
      "dtm",
      "sertifikat",
      "maslahat",
    ];
    const normalizedInputTopic =
      (input.topic as string) === "harbiy" ? "akademik" : input.topic;
    const topic: CommunityTopic = allowedTopics.includes(normalizedInputTopic as CommunityTopic)
      ? (normalizedInputTopic as CommunityTopic)
      : "umumiy";
    const title = sanitizeText(input.title, 140);
    const content = sanitizeText(input.content, 2000);

    if (title.length < 3) {
      return {
        ok: false,
        status: 400,
        error: "Mavzu sarlavhasi kamida 3 ta belgidan iborat bo‘lishi kerak.",
      };
    }
    if (content.length < 5) {
      return {
        ok: false,
        status: 400,
        error: "Xabar matni kamida 5 ta belgidan iborat bo‘lishi kerak.",
      };
    }

    const fallbackGuestName = sanitizeText(input.authorName, 60, "Talaba");
    const now = Date.now();
    const post: CommunityPost = {
      id: `post-${crypto.randomUUID()}`,
      topic,
      title,
      content,
      authorId: user?.id ?? `guest-${fallbackGuestName.toLowerCase()}`,
      authorName: user?.fullName || fallbackGuestName,
      authorUsername: user?.username || "talaba",
      authorRole: user?.role ?? "USER",
      authorAvatarUrl: user?.avatarUrl,
      likedByIds: [],
      replies: [],
      createdAt: now,
      updatedAt: now,
    };

    this.store.communityPosts = [post, ...(this.store.communityPosts ?? [])].slice(0, 300);
    this.save();
    return { ok: true, post };
  }

  public addCommunityReply(
    user: StoredUserRecord | null,
    postId: string,
    rawContent: unknown,
    rawAuthorName?: unknown
  ): { ok: true; post: CommunityPost; reply: CommunityReply } | { ok: false; error: string; status: number } {
    const posts = this.store.communityPosts ?? [];
    const target = posts.find((p) => p.id === postId);
    if (!target) {
      return { ok: false, status: 404, error: "Muhokama topilmadi." };
    }
    const content = sanitizeText(rawContent, 1200);
    if (content.length < 2) {
      return {
        ok: false,
        status: 400,
        error: "Javob matni kamida 2 ta belgidan iborat bo‘lishi kerak.",
      };
    }
    const fallbackGuestName = sanitizeText(rawAuthorName, 60, "Talaba");
    const reply: CommunityReply = {
      id: `rep-${crypto.randomUUID()}`,
      authorId: user?.id ?? `guest-${fallbackGuestName.toLowerCase()}`,
      authorName: user?.fullName || fallbackGuestName,
      authorUsername: user?.username || "talaba",
      authorRole: user?.role ?? "USER",
      content,
      createdAt: Date.now(),
    };
    target.replies = [...target.replies, reply];
    target.updatedAt = Date.now();
    this.save();
    return { ok: true, post: target, reply };
  }

  public toggleCommunityLike(
    actorId: string,
    postId: string
  ): { ok: true; post: CommunityPost } | { ok: false; error: string; status: number } {
    const posts = this.store.communityPosts ?? [];
    const target = posts.find((p) => p.id === postId);
    if (!target) {
      return { ok: false, status: 404, error: "Muhokama topilmadi." };
    }
    const cleanActor = sanitizeText(actorId, 80) || "guest";
    const exists = target.likedByIds.includes(cleanActor);
    target.likedByIds = exists
      ? target.likedByIds.filter((id) => id !== cleanActor)
      : [...target.likedByIds, cleanActor];
    this.save();
    return { ok: true, post: target };
  }

  public deleteCommunityPostByAdmin(
    actor: StoredUserRecord,
    postId: string
  ): { ok: true } | { ok: false; error: string; status: number } {
    const posts = this.store.communityPosts ?? [];
    const target = posts.find((p) => p.id === postId);
    if (!target) {
      return { ok: false, status: 404, error: "Muhokama topilmadi." };
    }
    this.store.communityPosts = posts.filter((p) => p.id !== postId);
    this.save();
    this.appendAuditLog(
      { id: actor.id, username: actor.username, role: actor.role },
      "community.post_delete",
      target.id,
      `Hamjamiyat muhokamasi o‘chirildi: ${target.title} (@${target.authorUsername})`
    );
    return { ok: true };
  }
}

