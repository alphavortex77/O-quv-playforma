import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type {
  MediaAsset,
  MediaCategory,
  PlatformConfigSnapshot,
  PlatformConfigState,
  ScheduledClassInput,
  ScheduledClassItem,
  SessionUserDto,
} from "../types/platform";
import type { AttemptRecord } from "../types/quiz";
import {
  BUILTIN_MEDIA_ASSETS,
  compileDesignCssVariables,
  createDefaultPlatformConfigState,
  hasAdminPermission,
} from "../utils/platformConfig";

const TOKEN_STORAGE_KEY = "oquv_platforma_bearer_v1";

interface AuthResult {
  ok: boolean;
  error?: string;
  needsOwnerSetup?: boolean;
}

interface PlatformConfigContextValue {
  sessionUser: SessionUserDto | null;
  needsOwnerSetup: boolean;
  loadingSession: boolean;
  configState: PlatformConfigState;
  effectiveConfig: PlatformConfigSnapshot;
  previewDraft: boolean;
  setPreviewDraft: (val: boolean) => void;
  mediaAssets: MediaAsset[];
  authHeaders: () => Record<string, string>;
  refreshAll: () => Promise<void>;
  bootstrapOwner: (input: {
    password: string;
    fullName?: string;
    email?: string;
  }) => Promise<AuthResult>;
  registerAccount: (input: {
    username: string;
    password: string;
    fullName?: string;
    targetTrack?: string;
  }) => Promise<AuthResult>;
  loginAccount: (input: { username: string; password: string }) => Promise<AuthResult>;
  syncGoogleAccount: (input: {
    uid: string;
    email: string;
    fullName: string;
  }) => Promise<void>;
  logoutAccount: () => Promise<void>;
  updateOwnProfile: (
    patch: Record<string, unknown>
  ) => Promise<{ ok: boolean; error?: string; user?: SessionUserDto }>;
  changeOwnPassword: (
    currentPassword: string,
    newPassword: string
  ) => Promise<{ ok: boolean; error?: string }>;
  patchDraftConfig: (
    patch: Partial<
      Pick<
        PlatformConfigSnapshot,
        | "design"
        | "background"
        | "heroes"
        | "navigation"
        | "pages"
        | "features"
        | "content"
        | "note"
      >
    >
  ) => Promise<{ ok: boolean; error?: string }>;
  publishDraftConfig: (note?: string) => Promise<{ ok: boolean; error?: string }>;
  restoreConfigVersion: (version: number) => Promise<{ ok: boolean; error?: string }>;
  uploadMediaFile: (params: {
    dataBase64: string;
    title?: string;
    alt?: string;
    category?: MediaCategory;
  }) => Promise<{ ok: boolean; error?: string; asset?: MediaAsset }>;
  deleteMediaAsset: (id: string) => Promise<{ ok: boolean; error?: string }>;
  recordAttemptTelemetry: (record: AttemptRecord) => Promise<boolean>;
  scheduledClasses: ScheduledClassItem[];
  classesLoading: boolean;
  refreshClasses: () => Promise<void>;
  createScheduledClass: (
    input: ScheduledClassInput
  ) => Promise<{ ok: boolean; error?: string; item?: ScheduledClassItem }>;
  updateScheduledClass: (
    id: string,
    patch: Partial<ScheduledClassInput>
  ) => Promise<{ ok: boolean; error?: string; item?: ScheduledClassItem }>;
  deleteScheduledClass: (id: string) => Promise<{ ok: boolean; error?: string }>;
}

const PlatformConfigContext = createContext<PlatformConfigContextValue | null>(null);

function loadStoredToken(): string | null {
  try {
    return sessionStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

function persistToken(token: string | null): void {
  try {
    if (token) {
      sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // ignore storage restriction
  }
}

export function PlatformConfigProvider({ children }: { children: ReactNode }) {
  const [sessionUser, setSessionUser] = useState<SessionUserDto | null>(null);
  const [needsOwnerSetup, setNeedsOwnerSetup] = useState<boolean>(false);
  const [loadingSession, setLoadingSession] = useState<boolean>(true);
  const [bearerToken, setBearerToken] = useState<string | null>(loadStoredToken);
  const [configState, setConfigState] = useState<PlatformConfigState>(
    createDefaultPlatformConfigState
  );
  const [previewDraft, setPreviewDraft] = useState<boolean>(false);
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>(() => [
    ...BUILTIN_MEDIA_ASSETS,
  ]);
  const [scheduledClasses, setScheduledClasses] = useState<ScheduledClassItem[]>([]);
  const [classesLoading, setClassesLoading] = useState<boolean>(true);

  const authHeaders = useCallback((): Record<string, string> => {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (bearerToken) {
      headers.Authorization = `Bearer ${bearerToken}`;
    }
    return headers;
  }, [bearerToken]);

  const refreshAll = useCallback(async () => {
    try {
      const [pubResp, sessResp, clsResp] = await Promise.all([
        fetch("/api/config/public", { credentials: "include" }),
        fetch("/api/auth/session", {
          credentials: "include",
          headers: bearerToken ? { Authorization: `Bearer ${bearerToken}` } : {},
        }),
        fetch("/api/classes", {
          credentials: "include",
          headers: bearerToken ? { Authorization: `Bearer ${bearerToken}` } : {},
        }),
      ]);

      if (pubResp.ok) {
        const pubData = (await pubResp.json()) as {
          published?: PlatformConfigSnapshot;
          media?: MediaAsset[];
        };
        if (pubData.published) {
          const published = pubData.published;
          setConfigState((prev) => ({
            ...prev,
            published,
            draft: prev.draft.version <= published.version ? published : prev.draft,
          }));
        }
        if (Array.isArray(pubData.media)) {
          setMediaAssets(pubData.media);
        }
      }

      if (clsResp.ok) {
        const clsData = (await clsResp.json()) as { classes?: ScheduledClassItem[] };
        if (Array.isArray(clsData.classes)) {
          setScheduledClasses(clsData.classes);
        }
      }

      if (sessResp.ok) {
        const sessData = (await sessResp.json()) as {
          needsOwnerSetup?: boolean;
          user?: SessionUserDto | null;
        };
        setNeedsOwnerSetup(Boolean(sessData.needsOwnerSetup));
        setSessionUser(sessData.user ?? null);

        if (sessData.user && hasAdminPermission(sessData.user)) {
          const stateResp = await fetch("/api/config/state", {
            credentials: "include",
            headers: bearerToken ? { Authorization: `Bearer ${bearerToken}` } : {},
          });
          if (stateResp.ok) {
            const stateData = (await stateResp.json()) as {
              config?: PlatformConfigState;
              media?: MediaAsset[];
            };
            if (stateData.config) setConfigState(stateData.config);
            if (Array.isArray(stateData.media)) setMediaAssets(stateData.media);
          }
        }
      }
    } catch {
      // keep safe built-in defaults if offline / standalone HTML export
    } finally {
      setLoadingSession(false);
      setClassesLoading(false);
    }
  }, [bearerToken]);

  useEffect(() => {
    void refreshAll();
  }, [refreshAll]);

  const effectiveConfig = useMemo(() => {
    if (previewDraft && hasAdminPermission(sessionUser)) {
      return configState.draft;
    }
    return configState.published;
  }, [previewDraft, sessionUser, configState]);

  const [isDarkTheme, setIsDarkTheme] = useState<boolean>(() =>
    typeof document !== "undefined"
      ? document.documentElement.classList.contains("dark")
      : true
  );

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    const syncClass = () => setIsDarkTheme(root.classList.contains("dark"));
    syncClass();
    const observer = new MutationObserver(syncClass);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  // Apply dynamic CSS custom properties from active design settings and active theme polarity
  useEffect(() => {
    const vars = compileDesignCssVariables(effectiveConfig.design, isDarkTheme);
    const root = document.documentElement;
    root.setAttribute("data-site-style", effectiveConfig.design.siteStyle || "airy");
    for (const [k, v] of Object.entries(vars)) {
      root.style.setProperty(k, v);
    }
  }, [effectiveConfig.design, isDarkTheme]);

  const bootstrapOwner = useCallback(
    async (input: {
      password: string;
      fullName?: string;
      email?: string;
    }): Promise<AuthResult> => {
      try {
        const resp = await fetch("/api/auth/bootstrap-owner", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });
        const data = (await resp.json()) as {
          user?: SessionUserDto;
          token?: string;
          error?: string;
        };
        if (!resp.ok || !data.user) {
          return { ok: false, error: data.error || "OWNER sozlashda xatolik." };
        }
        if (data.token) {
          setBearerToken(data.token);
          persistToken(data.token);
        }
        setNeedsOwnerSetup(false);
        setSessionUser(data.user);
        return { ok: true };
      } catch {
        return { ok: false, error: "Server bilan aloqa o‘rnatilmadi." };
      }
    },
    []
  );

  const registerAccount = useCallback(
    async (input: {
      username: string;
      password: string;
      fullName?: string;
      targetTrack?: string;
    }): Promise<AuthResult> => {
      try {
        const resp = await fetch("/api/auth/register", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });
        const data = (await resp.json()) as {
          user?: SessionUserDto;
          token?: string;
          error?: string;
        };
        if (!resp.ok || !data.user) {
          return { ok: false, error: data.error || "Ro‘yxatdan o‘tishda xatolik." };
        }
        if (data.token) {
          setBearerToken(data.token);
          persistToken(data.token);
        }
        setSessionUser(data.user);
        return { ok: true };
      } catch {
        return { ok: false, error: "Server bilan bog‘lanishda xatolik." };
      }
    },
    []
  );

  const loginAccount = useCallback(
    async (input: { username: string; password: string }): Promise<AuthResult> => {
      try {
        const resp = await fetch("/api/auth/login", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });
        const data = (await resp.json()) as {
          user?: SessionUserDto;
          token?: string;
          error?: string;
          needsOwnerSetup?: boolean;
        };
        if (!resp.ok || !data.user) {
          return {
            ok: false,
            error: data.error || "Kirishda xatolik.",
            needsOwnerSetup: Boolean(data.needsOwnerSetup),
          };
        }
        if (data.token) {
          setBearerToken(data.token);
          persistToken(data.token);
        }
        setSessionUser(data.user);
        return { ok: true };
      } catch {
        return { ok: false, error: "Server bilan bog‘lanishda xatolik." };
      }
    },
    []
  );

  const syncGoogleAccount = useCallback(
    async (input: { uid: string; email: string; fullName: string }) => {
      try {
        const resp = await fetch("/api/auth/google-sync", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });
        if (!resp.ok) return;
        const data = (await resp.json()) as {
          user?: SessionUserDto;
          token?: string;
        };
        if (data.token) {
          setBearerToken(data.token);
          persistToken(data.token);
        }
        if (data.user) {
          setSessionUser(data.user);
        }
      } catch {
        // ignore network errors
      }
    },
    []
  );

  const logoutAccount = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
        headers: authHeaders(),
      });
    } catch {
      // ignore
    }
    setBearerToken(null);
    persistToken(null);
    setSessionUser(null);
    setPreviewDraft(false);
  }, [authHeaders]);

  const updateOwnProfile = useCallback(
    async (patch: Record<string, unknown>) => {
      try {
        const resp = await fetch("/api/profile", {
          method: "PATCH",
          credentials: "include",
          headers: authHeaders(),
          body: JSON.stringify(patch),
        });
        const data = (await resp.json()) as {
          user?: SessionUserDto;
          error?: string;
        };
        if (!resp.ok || !data.user) {
          return { ok: false, error: data.error || "Profilni saqlashda xatolik." };
        }
        setSessionUser(data.user);
        return { ok: true, user: data.user };
      } catch {
        return { ok: false, error: "Server bilan aloqa xatoligi." };
      }
    },
    [authHeaders]
  );

  const changeOwnPassword = useCallback(
    async (currentPassword: string, newPassword: string) => {
      try {
        const resp = await fetch("/api/profile/password", {
          method: "POST",
          credentials: "include",
          headers: authHeaders(),
          body: JSON.stringify({ currentPassword, newPassword }),
        });
        const data = (await resp.json()) as { ok?: boolean; error?: string };
        if (!resp.ok) {
          return { ok: false, error: data.error || "Parolni yangilashda xatolik." };
        }
        return { ok: true };
      } catch {
        return { ok: false, error: "Server bilan aloqa xatoligi." };
      }
    },
    [authHeaders]
  );

  const patchDraftConfig = useCallback(
    async (
      patch: Partial<
        Pick<
          PlatformConfigSnapshot,
          | "design"
          | "background"
          | "heroes"
          | "navigation"
          | "pages"
          | "features"
          | "content"
          | "note"
        >
      >
    ) => {
      try {
        const resp = await fetch("/api/config/draft", {
          method: "PATCH",
          credentials: "include",
          headers: authHeaders(),
          body: JSON.stringify(patch),
        });
        const data = (await resp.json()) as {
          config?: PlatformConfigState;
          error?: string;
        };
        if (!resp.ok || !data.config) {
          return { ok: false, error: data.error || "Qoralamani saqlashda xatolik." };
        }
        setConfigState(data.config);
        return { ok: true };
      } catch {
        return { ok: false, error: "Server bilan aloqa xatoligi." };
      }
    },
    [authHeaders]
  );

  const publishDraftConfig = useCallback(
    async (note?: string) => {
      try {
        const resp = await fetch("/api/config/publish", {
          method: "POST",
          credentials: "include",
          headers: authHeaders(),
          body: JSON.stringify({ note }),
        });
        const data = (await resp.json()) as {
          config?: PlatformConfigState;
          error?: string;
        };
        if (!resp.ok || !data.config) {
          return { ok: false, error: data.error || "Nashr qilishda xatolik." };
        }
        setConfigState(data.config);
        return { ok: true };
      } catch {
        return { ok: false, error: "Server bilan aloqa xatoligi." };
      }
    },
    [authHeaders]
  );

  const restoreConfigVersion = useCallback(
    async (version: number) => {
      try {
        const resp = await fetch("/api/config/restore", {
          method: "POST",
          credentials: "include",
          headers: authHeaders(),
          body: JSON.stringify({ version }),
        });
        const data = (await resp.json()) as {
          config?: PlatformConfigState;
          error?: string;
        };
        if (!resp.ok || !data.config) {
          return { ok: false, error: data.error || "Versiyani tiklashda xatolik." };
        }
        setConfigState(data.config);
        return { ok: true };
      } catch {
        return { ok: false, error: "Server bilan aloqa xatoligi." };
      }
    },
    [authHeaders]
  );

  const uploadMediaFile = useCallback(
    async (params: {
      dataBase64: string;
      title?: string;
      alt?: string;
      category?: MediaCategory;
    }) => {
      try {
        const resp = await fetch("/api/media/upload", {
          method: "POST",
          credentials: "include",
          headers: authHeaders(),
          body: JSON.stringify(params),
        });
        const data = (await resp.json()) as {
          asset?: MediaAsset;
          media?: MediaAsset[];
          error?: string;
        };
        if (!resp.ok || !data.asset) {
          return { ok: false, error: data.error || "Rasmni yuklashda xatolik." };
        }
        if (Array.isArray(data.media)) setMediaAssets(data.media);
        return { ok: true, asset: data.asset };
      } catch {
        return { ok: false, error: "Server bilan aloqa xatoligi." };
      }
    },
    [authHeaders]
  );

  const deleteMediaAsset = useCallback(
    async (id: string) => {
      try {
        const resp = await fetch(`/api/media/${encodeURIComponent(id)}`, {
          method: "DELETE",
          credentials: "include",
          headers: authHeaders(),
        });
        const data = (await resp.json()) as {
          ok?: boolean;
          media?: MediaAsset[];
          error?: string;
        };
        if (!resp.ok) {
          return { ok: false, error: data.error || "Rasmni o‘chirishda xatolik." };
        }
        if (Array.isArray(data.media)) setMediaAssets(data.media);
        return { ok: true };
      } catch {
        return { ok: false, error: "Server bilan aloqa xatoligi." };
      }
    },
    [authHeaders]
  );

  const recordAttemptTelemetry = useCallback(
    async (record: AttemptRecord): Promise<boolean> => {
      try {
        const resp = await fetch("/api/telemetry/attempt", {
          method: "POST",
          credentials: "include",
          headers: authHeaders(),
          body: JSON.stringify({
            id: record.id,
            title: record.title,
            kind: record.kind,
            percentage: record.percentage,
            score: record.score,
            maxScore: record.maxScore,
            elapsedSeconds: record.elapsedSeconds,
            completedAt: record.completedAt,
          }),
        });
        return resp.ok;
      } catch {
        return false;
      }
    },
    [authHeaders]
  );

  const refreshClasses = useCallback(async () => {
    setClassesLoading(true);
    try {
      const resp = await fetch("/api/classes", {
        credentials: "include",
        headers: bearerToken ? { Authorization: `Bearer ${bearerToken}` } : {},
      });
      if (resp.ok) {
        const data = (await resp.json()) as { classes?: ScheduledClassItem[] };
        if (Array.isArray(data.classes)) setScheduledClasses(data.classes);
      }
    } catch {
      // keep existing state if offline
    } finally {
      setClassesLoading(false);
    }
  }, [bearerToken]);

  const createScheduledClass = useCallback(
    async (input: ScheduledClassInput) => {
      try {
        const resp = await fetch("/api/classes", {
          method: "POST",
          credentials: "include",
          headers: authHeaders(),
          body: JSON.stringify(input),
        });
        const data = (await resp.json()) as {
          item?: ScheduledClassItem;
          classes?: ScheduledClassItem[];
          error?: string;
        };
        if (!resp.ok || !data.item) {
          return { ok: false, error: data.error || "Darsni qo‘shishda xatolik yuz berdi." };
        }
        if (Array.isArray(data.classes)) setScheduledClasses(data.classes);
        return { ok: true, item: data.item };
      } catch {
        return { ok: false, error: "Server bilan aloqa xatoligi." };
      }
    },
    [authHeaders]
  );

  const updateScheduledClass = useCallback(
    async (id: string, patch: Partial<ScheduledClassInput>) => {
      try {
        const resp = await fetch(`/api/classes/${encodeURIComponent(id)}`, {
          method: "PATCH",
          credentials: "include",
          headers: authHeaders(),
          body: JSON.stringify(patch),
        });
        const data = (await resp.json()) as {
          item?: ScheduledClassItem;
          classes?: ScheduledClassItem[];
          error?: string;
        };
        if (!resp.ok || !data.item) {
          return { ok: false, error: data.error || "Darsni yangilashda xatolik." };
        }
        if (Array.isArray(data.classes)) setScheduledClasses(data.classes);
        return { ok: true, item: data.item };
      } catch {
        return { ok: false, error: "Server bilan aloqa xatoligi." };
      }
    },
    [authHeaders]
  );

  const deleteScheduledClass = useCallback(
    async (id: string) => {
      try {
        const resp = await fetch(`/api/classes/${encodeURIComponent(id)}`, {
          method: "DELETE",
          credentials: "include",
          headers: authHeaders(),
        });
        const data = (await resp.json()) as {
          ok?: boolean;
          classes?: ScheduledClassItem[];
          error?: string;
        };
        if (!resp.ok) {
          return { ok: false, error: data.error || "Darsni o‘chirishda xatolik." };
        }
        if (Array.isArray(data.classes)) setScheduledClasses(data.classes);
        return { ok: true };
      } catch {
        return { ok: false, error: "Server bilan aloqa xatoligi." };
      }
    },
    [authHeaders]
  );

  const value: PlatformConfigContextValue = {
    sessionUser,
    needsOwnerSetup,
    loadingSession,
    configState,
    effectiveConfig,
    previewDraft,
    setPreviewDraft,
    mediaAssets,
    authHeaders,
    refreshAll,
    bootstrapOwner,
    registerAccount,
    loginAccount,
    syncGoogleAccount,
    logoutAccount,
    updateOwnProfile,
    changeOwnPassword,
    patchDraftConfig,
    publishDraftConfig,
    restoreConfigVersion,
    uploadMediaFile,
    deleteMediaAsset,
    recordAttemptTelemetry,
    scheduledClasses,
    classesLoading,
    refreshClasses,
    createScheduledClass,
    updateScheduledClass,
    deleteScheduledClass,
  };

  return (
    <PlatformConfigContext.Provider value={value}>
      {children}
    </PlatformConfigContext.Provider>
  );
}

export function usePlatformConfig(): PlatformConfigContextValue {
  const ctx = useContext(PlatformConfigContext);
  if (!ctx) {
    throw new Error("usePlatformConfig must be used inside PlatformConfigProvider");
  }
  return ctx;
}
