import "dotenv/config";
import express, { type Request, type Response } from "express";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI } from "@google/genai";
import {
  prepareAudiobookFromInput,
  synthesizeAudiobookAudio,
} from "./server/audiobookService.ts";
import {
  MAX_UPLOAD_BYTES,
  PlatformAuthStore,
  toSessionUserDto,
  type StoredUserRecord,
} from "./server/authStore.ts";
import type { MediaCategory, PermissionKey } from "./src/types/platform.ts";
import {
  formatAudiobookApiError,
  type AudiobookEmotionId,
  type AudiobookToneId,
} from "./src/utils/audiobookUtils.ts";
import { hasAdminPermission, isValidSiteStyleId } from "./src/utils/platformConfig.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === "production";
const SESSION_COOKIE = "oquv_session";

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY sozlanmagan. Iltimos, Secrets bo‘limida kalitni tekshiring.");
  }
  return new GoogleGenAI({
    apiKey,
    apiVersion: "v1beta",
    httpOptions: {
      apiVersion: "v1beta",
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function isSafeHttpUrl(raw: unknown): raw is string {
  if (typeof raw !== "string") return false;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const result: Record<string, string> = {};
  if (!cookieHeader) return result;
  const parts = cookieHeader.split(";");
  for (const part of parts) {
    const eqIdx = part.indexOf("=");
    if (eqIdx <= 0) continue;
    const key = part.slice(0, eqIdx).trim();
    const val = part.slice(eqIdx + 1).trim();
    try {
      result[key] = decodeURIComponent(val);
    } catch {
      result[key] = val;
    }
  }
  return result;
}

function extractToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (typeof authHeader === "string" && authHeader.startsWith("Bearer ")) {
    const t = authHeader.slice(7).trim();
    if (t) return t;
  }
  const cookies = parseCookies(req.headers.cookie);
  return cookies[SESSION_COOKIE] ?? null;
}

function setSessionCookie(res: Response, token: string): void {
  const maxAgeSec = 7 * 24 * 60 * 60;
  const secureFlag = process.env.NODE_ENV === "production" ? "; Secure" : "";
  res.setHeader(
    "Set-Cookie",
    `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSec}${secureFlag}`
  );
}

function clearSessionCookie(res: Response): void {
  res.setHeader(
    "Set-Cookie",
    `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`
  );
}

function inferDraftPatchPermission(body: Record<string, unknown>): PermissionKey | undefined {
  if ("navigation" in body) return "manage_navigation";
  if ("design" in body) return "manage_design";
  if ("background" in body) return "manage_backgrounds";
  if ("content" in body) return "manage_content";
  if ("heroes" in body || "pages" in body || "features" in body) return "manage_sections";
  return undefined;
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  const store = new PlatformAuthStore();

  app.use(express.json({ limit: "25mb" }));

  const getCurrentUser = (req: Request): StoredUserRecord | null => {
    return store.verifySessionToken(extractToken(req));
  };

  const requireAuthenticated = (req: Request, res: Response): StoredUserRecord | null => {
    const user = getCurrentUser(req);
    if (!user) {
      res.status(401).json({ error: "Avval tizimga kiring." });
      return null;
    }
    return user;
  };

  const requireAdminAccess = (
    req: Request,
    res: Response,
    permission?: PermissionKey
  ): StoredUserRecord | null => {
    const user = requireAuthenticated(req, res);
    if (!user) return null;
    if (!hasAdminPermission(user, permission)) {
      res.status(403).json({ error: "Ushbu amal uchun yetarli ruxsat mavjud emas." });
      return null;
    }
    return user;
  };

  // Health probe
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  // Auth & Session Routes
  app.get("/api/auth/session", (req, res) => {
    const user = getCurrentUser(req);
    res.json({
      needsOwnerSetup: store.needsOwnerSetup(),
      user: user ? toSessionUserDto(user) : null,
    });
  });

  app.post("/api/auth/bootstrap-owner", (req, res) => {
    const result = store.bootstrapOwner({
      password: typeof req.body?.password === "string" ? req.body.password : "",
      fullName: typeof req.body?.fullName === "string" ? req.body.fullName : undefined,
      email: typeof req.body?.email === "string" ? req.body.email : undefined,
    });
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    setSessionCookie(res, result.token);
    res.json({ user: result.user, token: result.token });
  });

  app.post("/api/auth/register", (req, res) => {
    const result = store.registerUser({
      username: typeof req.body?.username === "string" ? req.body.username : "",
      password: typeof req.body?.password === "string" ? req.body.password : "",
      fullName: typeof req.body?.fullName === "string" ? req.body.fullName : undefined,
      targetTrack: typeof req.body?.targetTrack === "string" ? req.body.targetTrack : undefined,
      email: typeof req.body?.email === "string" ? req.body.email : undefined,
    });
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    setSessionCookie(res, result.token);
    res.json({ user: result.user, token: result.token });
  });

  app.post("/api/auth/login", (req, res) => {
    const result = store.loginUser({
      username: typeof req.body?.username === "string" ? req.body.username : "",
      password: typeof req.body?.password === "string" ? req.body.password : "",
    });
    if (!result.ok) {
      res.status(result.status).json({
        error: result.error,
        needsOwnerSetup: result.status === 428,
      });
      return;
    }
    setSessionCookie(res, result.token);
    res.json({ user: result.user, token: result.token });
  });

  app.post("/api/auth/google-sync", (req, res) => {
    const uid = typeof req.body?.uid === "string" ? req.body.uid.trim() : "";
    const email = typeof req.body?.email === "string" ? req.body.email.trim() : "";
    const fullName = typeof req.body?.fullName === "string" ? req.body.fullName.trim() : "Talaba";
    if (!uid || !email) {
      res.status(400).json({ error: "Google hisobi ma’lumotlari to‘liq emas." });
      return;
    }
    const synced = store.syncGoogleUser({ uid, email, fullName });
    setSessionCookie(res, synced.token);
    res.json({ user: synced.user, token: synced.token });
  });

  app.post("/api/auth/logout", (_req, res) => {
    clearSessionCookie(res);
    res.json({ ok: true });
  });

  // Own Profile Editing & Password Change
  app.patch("/api/profile", (req, res) => {
    const user = requireAuthenticated(req, res);
    if (!user) return;
    const result = store.updateOwnProfile(user.id, req.body ?? {});
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json({ user: result.user });
  });

  app.post("/api/profile/password", (req, res) => {
    const user = requireAuthenticated(req, res);
    if (!user) return;
    const currentPassword =
      typeof req.body?.currentPassword === "string" ? req.body.currentPassword : "";
    const newPassword =
      typeof req.body?.newPassword === "string" ? req.body.newPassword : "";
    const result = store.changeOwnPassword(user.id, currentPassword, newPassword);
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json({ ok: true });
  });

  // Public & Control Center Platform Configuration
  app.get("/api/config/public", (_req, res) => {
    res.json({
      published: store.getPublicPublishedConfig(),
      media: store.listAllMedia(),
    });
  });

  app.get("/api/config/state", (req, res) => {
    const user = requireAdminAccess(req, res);
    if (!user) return;
    res.json({
      config: store.getFullConfigState(),
      media: store.listAllMedia(),
    });
  });

  app.patch("/api/config/draft", (req, res) => {
    const body = (req.body && typeof req.body === "object" ? req.body : {}) as Record<
      string,
      unknown
    >;
    const perm = inferDraftPatchPermission(body);
    const actor = requireAdminAccess(req, res, perm);
    if (!actor) return;

    if (body.design && typeof body.design === "object") {
      const incomingDesign = body.design as Record<string, unknown>;
      if ("siteStyle" in incomingDesign && incomingDesign.siteStyle !== undefined) {
        if (!isValidSiteStyleId(incomingDesign.siteStyle)) {
          res.status(400).json({ error: "Tanlangan sayt uslubi (Style) mavjud emas." });
          return;
        }
        const currentState = store.getFullConfigState();
        const currentStyle = currentState.draft.design.siteStyle ?? "airy";
        if (incomingDesign.siteStyle !== currentStyle && actor.role !== "OWNER") {
          res.status(403).json({
            error: "Sayt uslubini (Style) faqat platforma egasi (OWNER) o‘zgartira oladi.",
          });
          return;
        }
      }
    }

    const config = store.patchDraftConfig(actor, body);
    res.json({ config });
  });

  app.post("/api/config/publish", (req, res) => {
    const actor = requireAdminAccess(req, res);
    if (!actor) return;
    const note = typeof req.body?.note === "string" ? req.body.note : undefined;
    const config = store.publishConfig(actor, note);
    res.json({ config });
  });

  app.post("/api/config/restore", (req, res) => {
    const actor = requireAdminAccess(req, res);
    if (!actor) return;
    const version = Number(req.body?.version);
    if (!Number.isFinite(version)) {
      res.status(400).json({ error: "Versiya raqami noto‘g‘ri." });
      return;
    }
    const config = store.restoreConfigVersion(actor, version);
    res.json({ config });
  });

  // Media Library & Authenticated Image Upload
  app.get("/api/media", (_req, res) => {
    res.json({ media: store.listAllMedia() });
  });

  app.post("/api/media/upload", (req, res) => {
    const actor = requireAuthenticated(req, res);
    if (!actor) return;
    const category =
      typeof req.body?.category === "string"
        ? (req.body.category as MediaCategory)
        : "uploaded";
    // Regular users may upload avatars/banners for their own profile; other categories require manage_media
    if (
      category !== "avatar" &&
      !hasAdminPermission(actor, "manage_media")
    ) {
      res.status(403).json({ error: "Media kutubxonasiga rasm yuklash huquqingiz yo‘q." });
      return;
    }

    const rawBase64 = typeof req.body?.dataBase64 === "string" ? req.body.dataBase64 : "";
    const cleaned = rawBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, "");
    if (!cleaned) {
      res.status(400).json({ error: "Rasm ma’lumoti yuborilmadi." });
      return;
    }
    const buf = Buffer.from(cleaned, "base64");
    if (buf.length > MAX_UPLOAD_BYTES) {
      res.status(400).json({ error: "Rasm hajmi 3 MB dan oshmasligi kerak." });
      return;
    }

    const result = store.uploadMediaBuffer(actor, {
      buffer: buf,
      title: typeof req.body?.title === "string" ? req.body.title : undefined,
      alt: typeof req.body?.alt === "string" ? req.body.alt : undefined,
      category,
    });
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json({ asset: result.asset, media: store.listAllMedia() });
  });

  app.delete("/api/media/:id", (req, res) => {
    const actor = requireAdminAccess(req, res, "manage_media");
    if (!actor) return;
    const result = store.deleteUploadedMedia(actor, req.params.id);
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json({ ok: true, media: store.listAllMedia() });
  });

  app.get("/api/media/file/:filename", (req, res) => {
    const resolved = store.resolveUploadedFilePath(req.params.filename);
    if (!resolved) {
      res.status(404).json({ error: "Rasm topilmadi." });
      return;
    }
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cache-Control", "public, max-age=86400");
    res.sendFile(resolved);
  });

  // User, Admin & Permission Management
  app.get("/api/admin/users", (req, res) => {
    const actor = requireAdminAccess(req, res);
    if (!actor) return;
    if (
      !hasAdminPermission(actor, "manage_users") &&
      !hasAdminPermission(actor, "manage_admins") &&
      !hasAdminPermission(actor, "manage_permissions")
    ) {
      res.status(403).json({ error: "Foydalanuvchilar ro‘yxatini ko‘rish huquqingiz yo‘q." });
      return;
    }
    res.json({ users: store.listUsersForAdmin() });
  });

  app.patch("/api/admin/users/:id", (req, res) => {
    const actor = requireAdminAccess(req, res);
    if (!actor) return;
    const result = store.updateUserByAdmin(actor, req.params.id, req.body ?? {});
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json({ user: result.user });
  });

  app.delete("/api/admin/users/:id", (req, res) => {
    const actor = requireAdminAccess(req, res, "manage_users");
    if (!actor) return;
    const result = store.deleteUserByAdmin(actor, req.params.id);
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json({ ok: true });
  });

  // Real Platform Analytics & Audit Logs
  app.get("/api/admin/analytics", (req, res) => {
    const actor = requireAdminAccess(req, res, "view_analytics");
    if (!actor) return;
    res.json({ analytics: store.getAnalyticsSummary() });
  });

  app.get("/api/admin/audit-logs", (req, res) => {
    const actor = requireAdminAccess(req, res, "manage_security");
    if (!actor) return;
    res.json({ logs: store.getAuditLogs() });
  });

  app.post("/api/telemetry/attempt", (req, res) => {
    const user = getCurrentUser(req);
    const body = req.body ?? {};
    store.recordAttemptTelemetry(user, {
      id: typeof body.id === "string" ? body.id : "",
      title: typeof body.title === "string" ? body.title : "Test",
      kind: typeof body.kind === "string" ? body.kind : "ticket",
      percentage: Number(body.percentage),
      score: Number(body.score),
      maxScore: Number(body.maxScore),
      elapsedSeconds: Number(body.elapsedSeconds),
      completedAt: Number(body.completedAt),
    });
    res.json({ ok: true });
  });

  app.post("/api/attempts/sync", (req, res) => {
    const user = getCurrentUser(req);
    const list = Array.isArray(req.body?.attempts) ? req.body.attempts : [];
    const syncedCount = store.syncAttemptBatch(user, list);
    res.json({ ok: true, syncedCount });
  });

  // Real Community Discussion Forum Routes
  app.get("/api/community/posts", (_req, res) => {
    res.json({ posts: store.listCommunityPosts() });
  });

  app.post("/api/community/posts", (req, res) => {
    const user = getCurrentUser(req);
    const result = store.createCommunityPost(user, req.body ?? {});
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.status(201).json({
      post: result.post,
      posts: store.listCommunityPosts(),
    });
  });

  app.post("/api/community/posts/:id/reply", (req, res) => {
    const user = getCurrentUser(req);
    const result = store.addCommunityReply(
      user,
      req.params.id,
      req.body?.content,
      req.body?.authorName
    );
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.status(201).json({
      post: result.post,
      reply: result.reply,
      posts: store.listCommunityPosts(),
    });
  });

  app.post("/api/community/posts/:id/like", (req, res) => {
    const user = getCurrentUser(req);
    const clientActor =
      typeof req.body?.actorKey === "string" ? req.body.actorKey : "guest";
    const actorId = user?.id ?? clientActor;
    const result = store.toggleCommunityLike(actorId, req.params.id);
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json({
      post: result.post,
      posts: store.listCommunityPosts(),
    });
  });

  app.delete("/api/admin/community/posts/:id", (req, res) => {
    const actor = requireAdminAccess(req, res, "manage_content");
    if (!actor) return;
    const result = store.deleteCommunityPostByAdmin(actor, req.params.id);
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json({
      ok: true,
      posts: store.listCommunityPosts(),
    });
  });

  // Real Scheduled Classes Calendar Routes (empty until OWNER/ADMIN creates real records)
  app.get("/api/classes", (req, res) => {
    const user = getCurrentUser(req);
    const includeUnpublished = Boolean(user && hasAdminPermission(user, "manage_sections"));
    res.json({ classes: store.listScheduledClasses(includeUnpublished) });
  });

  app.post("/api/classes", (req, res) => {
    const actor = requireAdminAccess(req, res, "manage_sections");
    if (!actor) return;
    const result = store.createScheduledClass(actor, req.body ?? {});
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.status(201).json({
      item: result.item,
      classes: store.listScheduledClasses(true),
    });
  });

  app.patch("/api/classes/:id", (req, res) => {
    const actor = requireAdminAccess(req, res, "manage_sections");
    if (!actor) return;
    const result = store.updateScheduledClass(actor, req.params.id, req.body ?? {});
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json({
      item: result.item,
      classes: store.listScheduledClasses(true),
    });
  });

  app.delete("/api/classes/:id", (req, res) => {
    const actor = requireAdminAccess(req, res, "manage_sections");
    if (!actor) return;
    const result = store.deleteScheduledClass(actor, req.params.id);
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json({
      ok: true,
      classes: store.listScheduledClasses(true),
    });
  });

  // Server-side Google Search Grounded Study Assistant (gemini-4-hydrogen + googleSearch)
  app.post("/api/ai/search-study", async (req, res) => {
    try {
      const rawQuery = typeof req.body?.query === "string" ? req.body.query.trim() : "";
      const rawSubject = typeof req.body?.subject === "string" ? req.body.subject.trim().slice(0, 80) : "";

      if (rawQuery.length < 3 || rawQuery.length > 400) {
        res.status(400).json({
          error: "Savol matni 3 tadan 400 tagacha belgidan iborat bo‘lishi kerak.",
        });
        return;
      }

      const ai = getGeminiClient();
      const promptText = rawSubject
        ? `Fan yoki yo‘nalish: ${rawSubject}\nO‘quvchi savoli: ${rawQuery}`
        : rawQuery;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: promptText,
        config: {
          systemInstruction:
            "Siz O‘zbekiston o‘quv platformasining akademik maslahatchisisiz (DTM, Milliy Sertifikat va Akademik Modullar yo‘nalishlari). O‘zbek tilida aniq, tushunarli, faktlarga asoslangan qisqa o‘quv tushuntirish bering.",
          tools: [{ googleSearch: {} }],
        },
      });

      const answer = (response.text ?? "").trim();
      const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
      const sources: Array<{ title: string; uri: string }> = [];
      const seenUris = new Set<string>();

      for (const chunk of rawChunks) {
        const uri = chunk?.web?.uri;
        const title = chunk?.web?.title;
        if (isSafeHttpUrl(uri) && !seenUris.has(uri)) {
          seenUris.add(uri);
          sources.push({
            uri,
            title: typeof title === "string" && title.trim() ? title.trim() : uri,
          });
        }
      }

      res.json({
        answer: answer || "Javob olinmadi. Boshqa aniqroq savol kiriting.",
        sources: sources.slice(0, 6),
      });
    } catch (err: unknown) {
      console.error("Google Search study query failed:", err);
      const status =
        typeof (err as { status?: unknown })?.status === "number"
          ? ((err as { status: number }).status)
          : 500;
      const msg =
        err instanceof Error && err.message
          ? err.message
          : "So‘rovni bajarishda xatolik yuz berdi.";
      res.status(status >= 400 && status < 600 ? status : 500).json({ error: msg });
    }
  });

  // PDF -> Corrected & Chaptered Audiobook Studio Routes (100% free & unlimited, zero API key required)
  app.post("/api/audiobooks/prepare", async (req, res) => {
    try {
      let ai: GoogleGenAI | null = null;
      try {
        if (process.env.GEMINI_API_KEY) {
          ai = getGeminiClient();
        }
      } catch {
        ai = null;
      }
      const pdfBase64 = typeof req.body?.pdfBase64 === "string" ? req.body.pdfBase64 : undefined;
      const fileName = typeof req.body?.fileName === "string" ? req.body.fileName : undefined;
      const rawText = typeof req.body?.rawText === "string" ? req.body.rawText : undefined;

      const prepared = await prepareAudiobookFromInput(ai, {
        pdfBase64,
        fileName,
        rawText,
      });
      res.json(prepared);
    } catch (err: unknown) {
      const formatted = formatAudiobookApiError(
        err,
        "PDF faylni tahlil qilishda xatolik yuz berdi."
      );
      if (formatted.status === 429 || formatted.status === 503) {
        console.warn(`Audiobook prepare busy (${formatted.status}): ${formatted.message}`);
      } else {
        console.error("Audiobook prepare failed:", err);
      }
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post("/api/audiobooks/narrate", async (req, res) => {
    try {
      const text = typeof req.body?.text === "string" ? req.body.text : "";
      const voiceId = typeof req.body?.voiceId === "string" ? req.body.voiceId : undefined;
      const toneId = typeof req.body?.toneId === "string" ? (req.body.toneId as AudiobookToneId) : undefined;
      const emotionId =
        typeof req.body?.emotionId === "string"
          ? (req.body.emotionId as AudiobookEmotionId)
          : undefined;
      const humanReactions =
        typeof req.body?.humanReactions === "boolean" ? req.body.humanReactions : true;
      const highQuality = Boolean(req.body?.highQuality);
      const customRateDeltaPct =
        typeof req.body?.customRateDeltaPct === "number" ? req.body.customRateDeltaPct : 0;
      const customPitchDeltaHz =
        typeof req.body?.customPitchDeltaHz === "number" ? req.body.customPitchDeltaHz : 0;

      if (!text.trim()) {
        res.status(400).json({ error: "Ovozlashtirish uchun matn bo‘sh bo‘lmasligi kerak." });
        return;
      }

      const audio = await synthesizeAudiobookAudio({
        text,
        voiceId,
        toneId,
        emotionId,
        humanReactions,
        highQuality,
        customRateDeltaPct,
        customPitchDeltaHz,
      });
      res.json(audio);
    } catch (err: unknown) {
      const formatted = formatAudiobookApiError(
        err,
        "Ovoz sintez qilishda xatolik yuz berdi."
      );
      console.error("Audiobook TTS synthesis failed:", err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const isHmrDisabled = process.env.DISABLE_HMR !== "false";
    const disableHmrClientWsPlugin = {
      name: "disable-hmr-client-ws",
      enforce: "post" as const,
      transform(code: string, id: string) {
        const cleanId = id.split("?")[0].replace(/\\/g, "/");
        if (
          cleanId.endsWith("/vite/dist/client/client.mjs") ||
          cleanId.endsWith("/vite/dist/client/bundledDevClient.mjs")
        ) {
          return {
            code: code.replace(
              "const createWebSocketModuleRunnerTransport = (options) => {",
              'const createWebSocketModuleRunnerTransport = () => ({ connect({ onMessage }) { onMessage?.({ type: "connected" }); }, disconnect() {}, send() {} }); const _disabledCreateWsTransport = (options) => {'
            ),
            map: null,
          };
        }
        return null;
      },
    };
    const vite = await createViteServer({
      root: __dirname,
      plugins: isHmrDisabled ? [disableHmrClientWsPlugin] : [],
      server: {
        middlewareMode: true,
        hmr: isHmrDisabled ? false : { server: httpServer },
        ws: isHmrDisabled ? false : undefined,
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.get("/oquv-platforma.html", (_req, res, next) => {
      const target = path.join(distDir, "oquv-platforma.html");
      if (!fs.existsSync(target)) {
        next();
        return;
      }
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader(
        "Content-Disposition",
        'attachment; filename="oquv-platforma.html"'
      );
      res.sendFile(target);
    });
    app.use(express.static(distDir));
    app.get("/{*path}", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`O'quv Platforma server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
