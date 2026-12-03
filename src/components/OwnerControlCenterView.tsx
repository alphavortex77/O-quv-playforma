import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowLeft,
  Award,
  BarChart3,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Crown,
  Database,
  Download,
  Eye,
  FileText,
  Globe,
  GraduationCap,
  History,
  Image as ImageIcon,
  KeyRound,
  Layers,
  LayoutDashboard,
  Lock,
  Menu,
  MessageSquare,
  Palette,
  Rocket,
  ScrollText,
  Search,
  Shield,
  Sparkles,
  ToggleRight,
  UserCheck,
  Users,
} from "lucide-react";
import { usePlatformConfig } from "../contexts/PlatformConfigContext";
import type {
  AuditLogEntry,
  CommunityPost,
  PermissionKey,
  PlatformAnalyticsSummary,
  SessionUserDto,
  UserRole,
} from "../types/platform";
import type { AppView } from "../types/quiz";
import { hasAdminPermission } from "../utils/platformConfig";
import { FloatingInput } from "./ui/FloatingInput";
import { OwnerClassesSchedulePanel } from "./owner/OwnerClassesSchedulePanel";
import { OwnerCmsNavFeaturesPanel } from "./owner/OwnerCmsNavFeaturesPanel";
import { OwnerDesignBackgroundPanel } from "./owner/OwnerDesignBackgroundPanel";
import { OwnerOverviewPanel } from "./owner/OwnerOverviewPanel";
import { OwnerStyleGalleryPanel } from "./owner/OwnerStyleGalleryPanel";
import { OwnerUsersSubjectsSecurityPanel } from "./owner/OwnerUsersSubjectsSecurityPanel";

type ControlSectionId =
  | "overview"
  | "style"
  | "design"
  | "backgrounds"
  | "hero_banners"
  | "media_library"
  | "content_cms"
  | "community_moderation"
  | "pages"
  | "classes_schedule"
  | "navigation"
  | "rgb_colors"
  | "users"
  | "admins"
  | "permissions"
  | "profile_settings"
  | "subjects"
  | "milliy_sertifikat"
  | "dtm_trening"
  | "harbiy_akademiya"
  | "question_bank"
  | "test_results"
  | "learning_analytics"
  | "features"
  | "html_export"
  | "security"
  | "audit_logs";

type ControlGroup =
  | "Asosiy"
  | "Dizayn va Kontent"
  | "Foydalanuvchilar"
  | "Akademiya va Tahlil"
  | "Tizim";

interface NavSectionItem {
  id: ControlSectionId;
  num: number;
  label: string;
  group: ControlGroup;
  icon: typeof LayoutDashboard;
  perm?: PermissionKey;
  ownerOnly?: boolean;
}

const CONTROL_SECTIONS: ReadonlyArray<NavSectionItem> = [
  { id: "overview", num: 1, label: "Umumiy ko‘rinish", group: "Asosiy", icon: LayoutDashboard },
  { id: "style", num: 2, label: "Sayt uslubi (Style)", group: "Dizayn va Kontent", icon: Sparkles, perm: "manage_design", ownerOnly: true },
  { id: "design", num: 3, label: "Sayt dizayni", group: "Dizayn va Kontent", icon: Palette, perm: "manage_design" },
  { id: "backgrounds", num: 4, label: "Fon va dekoratsiyalar", group: "Dizayn va Kontent", icon: Sparkles, perm: "manage_backgrounds" },
  { id: "hero_banners", num: 5, label: "Hero bannerlar", group: "Dizayn va Kontent", icon: Layers, perm: "manage_sections" },
  { id: "media_library", num: 6, label: "Rasmlar kutubxonasi", group: "Dizayn va Kontent", icon: ImageIcon, perm: "manage_media" },
  { id: "content_cms", num: 7, label: "Matnlar va kontent", group: "Dizayn va Kontent", icon: FileText, perm: "manage_content" },
  { id: "community_moderation", num: 8, label: "Hamjamiyat moderatsiyasi", group: "Dizayn va Kontent", icon: MessageSquare, perm: "manage_content" },
  { id: "pages", num: 9, label: "Sahifalarni boshqarish", group: "Dizayn va Kontent", icon: Globe, perm: "manage_sections" },
  { id: "classes_schedule", num: 10, label: "Kalendardagi darslar", group: "Akademiya va Tahlil", icon: CalendarDays, perm: "manage_sections" },
  { id: "navigation", num: 11, label: "Menyu boshqaruvi", group: "Dizayn va Kontent", icon: Menu, perm: "manage_navigation" },
  { id: "rgb_colors", num: 12, label: "Rang palitrasi", group: "Dizayn va Kontent", icon: Palette, perm: "manage_design" },
  { id: "users", num: 13, label: "Foydalanuvchilar", group: "Foydalanuvchilar", icon: Users, perm: "manage_users" },
  { id: "admins", num: 14, label: "Administratorlar", group: "Foydalanuvchilar", icon: Crown, perm: "manage_admins" },
  { id: "permissions", num: 15, label: "Ruxsatlar", group: "Foydalanuvchilar", icon: KeyRound, perm: "manage_permissions" },
  { id: "profile_settings", num: 16, label: "Profil sozlamalari", group: "Foydalanuvchilar", icon: UserCheck },
  { id: "subjects", num: 17, label: "Fanlar", group: "Akademiya va Tahlil", icon: BookOpen, perm: "manage_subjects" },
  { id: "milliy_sertifikat", num: 18, label: "Milliy Sertifikat", group: "Akademiya va Tahlil", icon: Award, perm: "manage_subjects" },
  { id: "dtm_trening", num: 19, label: "DTM Trening", group: "Akademiya va Tahlil", icon: GraduationCap, perm: "manage_subjects" },
  { id: "harbiy_akademiya", num: 20, label: "Akademik Modullar", group: "Akademiya va Tahlil", icon: Shield, perm: "manage_subjects" },
  { id: "question_bank", num: 21, label: "Savollar bazasi", group: "Akademiya va Tahlil", icon: Database, perm: "manage_questions" },
  { id: "test_results", num: 22, label: "Test natijalari", group: "Akademiya va Tahlil", icon: BarChart3, perm: "view_analytics" },
  { id: "learning_analytics", num: 23, label: "O‘zlashtirish analitikasi", group: "Akademiya va Tahlil", icon: Activity, perm: "view_analytics" },
  { id: "features", num: 24, label: "Platforma funksiyalari", group: "Tizim", icon: ToggleRight, perm: "manage_sections" },
  { id: "html_export", num: 25, label: "HTML eksport", group: "Tizim", icon: Download },
  { id: "security", num: 26, label: "Xavfsizlik", group: "Tizim", icon: Lock, perm: "manage_security" },
  { id: "audit_logs", num: 27, label: "Audit jurnali", group: "Tizim", icon: ScrollText, perm: "manage_security" },
];

interface OwnerControlCenterViewProps {
  initialSection?: string;
  onNavigate: (view: AppView) => void;
}

export function OwnerControlCenterView({
  initialSection,
  onNavigate,
}: OwnerControlCenterViewProps) {
  const {
    sessionUser,
    configState,
    previewDraft,
    setPreviewDraft,
    mediaAssets,
    authHeaders,
    patchDraftConfig,
    publishDraftConfig,
    restoreConfigVersion,
    uploadMediaFile,
    deleteMediaAsset,
  } = usePlatformConfig();

  const [activeSection, setActiveSection] = useState<ControlSectionId>(() => {
    if (
      initialSection &&
      CONTROL_SECTIONS.some((s) => s.id === initialSection)
    ) {
      return initialSection as ControlSectionId;
    }
    return "overview";
  });

  useEffect(() => {
    if (initialSection && CONTROL_SECTIONS.some((s) => s.id === initialSection)) {
      setActiveSection(initialSection as ControlSectionId);
    }
  }, [initialSection]);

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarSearch, setSidebarSearch] = useState("");
  const [publishNote, setPublishNote] = useState("");
  const [publishing, setPublishing] = useState(false);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  const [users, setUsers] = useState<SessionUserDto[]>([]);
  const [analytics, setAnalytics] = useState<PlatformAnalyticsSummary | null>(null);
  const [loadingAnalytics, setLoadingAnalytics] = useState(false);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>([]);

  const visibleSections = useMemo(() => {
    const allowed = CONTROL_SECTIONS.filter((item) => {
      if (item.ownerOnly && sessionUser?.role !== "OWNER") return false;
      return item.perm ? hasAdminPermission(sessionUser, item.perm) : true;
    });
    const q = sidebarSearch.trim().toLowerCase();
    if (!q) return allowed;
    return allowed.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || String(item.num).includes(q)
    );
  }, [sessionUser, sidebarSearch]);

  const fetchAdminData = useCallback(async () => {
    if (!sessionUser || !hasAdminPermission(sessionUser)) return;
    setLoadingAnalytics(true);
    try {
      const headers = authHeaders();
      const [uRes, aRes, lRes, cRes] = await Promise.all([
        fetch("/api/admin/users", { credentials: "include", headers }),
        fetch("/api/admin/analytics", { credentials: "include", headers }),
        fetch("/api/admin/audit-logs", { credentials: "include", headers }),
        fetch("/api/community/posts", { credentials: "include" }),
      ]);
      if (uRes.ok) {
        const uData = (await uRes.json()) as { users?: SessionUserDto[] };
        if (Array.isArray(uData.users)) setUsers(uData.users);
      }
      if (aRes.ok) {
        const aData = (await aRes.json()) as { analytics?: PlatformAnalyticsSummary };
        if (aData.analytics) setAnalytics(aData.analytics);
      }
      if (lRes.ok) {
        const lData = (await lRes.json()) as { logs?: AuditLogEntry[] };
        if (Array.isArray(lData.logs)) setAuditLogs(lData.logs);
      }
      if (cRes.ok) {
        const cData = (await cRes.json()) as { posts?: CommunityPost[] };
        if (Array.isArray(cData.posts)) setCommunityPosts(cData.posts);
      }
    } catch {
      // ignore offline
    } finally {
      setLoadingAnalytics(false);
    }
  }, [sessionUser, authHeaders]);

  useEffect(() => {
    void fetchAdminData();
  }, [fetchAdminData]);

  const showStatus = (msg: string) => {
    setStatusBanner(msg);
    window.setTimeout(() => setStatusBanner(null), 3200);
  };

  const handlePublish = async () => {
    setPublishing(true);
    const res = await publishDraftConfig(publishNote.trim() || undefined);
    setPublishing(false);
    if (res.ok) {
      setPublishNote("");
      showStatus("Qoralama konfiguratsiya barcha foydalanuvchilar uchun nashr qilindi!");
      void fetchAdminData();
    } else {
      showStatus(res.error ?? "Nashr qilishda xatolik");
    }
  };

  const handleRestore = async (versionStr: string) => {
    const version = Number(versionStr);
    if (!Number.isFinite(version) || version <= 0) return;
    const res = await restoreConfigVersion(version);
    if (res.ok) {
      showStatus(`Versiya v${version} qoralamaga tiklandi!`);
      void fetchAdminData();
    } else {
      showStatus(res.error ?? "Versiyani tiklashda xatolik");
    }
  };

  const handleUpdateUser = async (
    userId: string,
    patch: { role?: UserRole; status?: "active" | "suspended"; permissions?: Record<string, boolean> }
  ) => {
    try {
      const resp = await fetch(`/api/admin/users/${encodeURIComponent(userId)}`, {
        method: "PATCH",
        credentials: "include",
        headers: authHeaders(),
        body: JSON.stringify(patch),
      });
      const data = (await resp.json()) as { user?: SessionUserDto; error?: string };
      if (!resp.ok || !data.user) {
        return { ok: false, error: data.error ?? "Yangilashda xatolik" };
      }
      setUsers((prev) => prev.map((u) => (u.id === userId ? data.user! : u)));
      void fetchAdminData();
      return { ok: true };
    } catch {
      return { ok: false, error: "Server bilan aloqa xatoligi" };
    }
  };

  const handleDeleteUser = async (userId: string) => {
    try {
      const resp = await fetch(`/api/admin/users/${encodeURIComponent(userId)}`, {
        method: "DELETE",
        credentials: "include",
        headers: authHeaders(),
      });
      const data = (await resp.json()) as { ok?: boolean; error?: string };
      if (!resp.ok) {
        return { ok: false, error: data.error ?? "O‘chirishda xatolik" };
      }
      setUsers((prev) => prev.filter((u) => u.id !== userId));
      void fetchAdminData();
      return { ok: true };
    } catch {
      return { ok: false, error: "Server bilan aloqa xatoligi" };
    }
  };

  const handleDeleteCommunityPost = async (postId: string) => {
    try {
      const resp = await fetch(`/api/admin/community/posts/${encodeURIComponent(postId)}`, {
        method: "DELETE",
        credentials: "include",
        headers: authHeaders(),
      });
      const data = (await resp.json()) as {
        ok?: boolean;
        posts?: CommunityPost[];
        error?: string;
      };
      if (!resp.ok) {
        return { ok: false, error: data.error ?? "O‘chirishda xatolik" };
      }
      if (Array.isArray(data.posts)) {
        setCommunityPosts(data.posts);
      } else {
        setCommunityPosts((prev) => prev.filter((p) => p.id !== postId));
      }
      void fetchAdminData();
      return { ok: true };
    } catch {
      return { ok: false, error: "Server bilan aloqa xatoligi" };
    }
  };

  if (!sessionUser || !hasAdminPermission(sessionUser)) {
    return (
      <div className="royal-card rounded-3xl p-10 text-center space-y-4">
        <Crown className="w-10 h-10 text-[var(--royal-gold)] mx-auto" aria-hidden="true" />
        <h1 className="font-display text-2xl font-bold text-[var(--royal-ink)]">
          Boshqaruv Paneliga Ruxsat Cheklangan
        </h1>
        <p className="text-sm text-[var(--royal-muted)] max-w-md mx-auto">
          Ushbu boshqaruv markazi faqat OWNER va ruxsat etilgan ADMIN hisoblari uchun ochiq.
        </p>
        <button
          type="button"
          onClick={() => onNavigate("platform")}
          className="px-6 py-2.5 rounded-xl royal-btn-primary text-xs font-bold cursor-pointer"
        >
          Platformaga qaytish
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Top Control Bar: Identity + Draft Preview + Publish + Restore */}
      <section className="airly-glass rounded-[26px] p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl border border-[var(--royal-gold-line)]/65 bg-[var(--royal-surface-2)] flex items-center justify-center shrink-0">
            <Crown className="w-5 h-5 text-[var(--royal-gold)]" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-xs font-mono-num font-bold text-[var(--royal-gold)]">
              <span>@{sessionUser.username}</span>
              <span>·</span>
              <span>{sessionUser.role}</span>
              <span>·</span>
              <span>Qoralama v{configState.draft.version}</span>
            </div>
            <h1 className="font-display text-lg sm:text-xl font-bold text-[var(--royal-ink)]">
              O‘quv platformasi · Boshqaruv Markazi
            </h1>
            <p className="text-[11px] text-[var(--royal-muted)]">
              Akademik tizim, kontent va foydalanuvchilar boshqaruvi
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPreviewDraft(!previewDraft)}
            aria-pressed={previewDraft}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              previewDraft
                ? "royal-btn-primary !min-h-0"
                : "royal-btn-outline text-[var(--royal-ink)]"
            }`}
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{previewDraft ? "Qoralama faol" : "Qoralama ko‘rish"}</span>
          </button>

          <input
            type="text"
            value={publishNote}
            onChange={(e) => setPublishNote(e.target.value)}
            placeholder="Versiya izohi..."
            aria-label="Nashr qilish izohi"
            className="px-3 py-2 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] text-xs text-[var(--royal-ink)] w-36 sm:w-44"
          />

          <button
            type="button"
            disabled={publishing}
            onClick={handlePublish}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl royal-btn-primary !min-h-0 text-xs font-bold cursor-pointer disabled:opacity-60"
          >
            <Rocket className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{publishing ? "Saqlanmoqda..." : "Nashr qilish"}</span>
          </button>

          {configState.previousSnapshots.length > 0 && (
            <div className="inline-flex items-center gap-1.5">
              <History className="w-3.5 h-3.5 text-[var(--royal-muted)]" aria-hidden="true" />
              <select
                aria-label="Oldingi versiyani tiklash"
                defaultValue=""
                onChange={(e) => {
                  void handleRestore(e.target.value);
                  e.target.value = "";
                }}
                className="px-2.5 py-2 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] text-xs text-[var(--royal-ink)]"
              >
                <option value="" disabled>
                  Versiyani tiklash...
                </option>
                {configState.previousSnapshots.map((snap) => (
                  <option key={snap.version} value={snap.version}>
                    v{snap.version} · {snap.note || new Date(snap.updatedAt).toLocaleTimeString("uz-UZ")}
                  </option>
                ))}
              </select>
            </div>
          )}

          <button
            type="button"
            onClick={() => onNavigate("platform")}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl royal-btn-tactile text-xs font-semibold text-[var(--royal-ink)] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Saytga</span>
          </button>
        </div>
      </section>

      {statusBanner && (
        <div
          role="status"
          className="rounded-xl border border-[var(--royal-ok)] bg-[var(--royal-ok-bg)] px-4 py-2.5 flex items-center gap-2 text-xs font-bold text-[var(--royal-ok)]"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{statusBanner}</span>
        </div>
      )}

      {/* Mobile Section Scroller */}
      <div className="lg:hidden flex items-center gap-1.5 overflow-x-auto pb-1">
        {visibleSections.map((item) => {
          const Icon = item.icon;
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveSection(item.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? "royal-btn-primary !min-h-0"
                  : "royal-btn-tactile text-[var(--royal-muted)]"
              }`}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Split Grid: Collapsible Sidebar + Active Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Desktop Collapsible Sidebar */}
        <aside
          aria-label="Boshqaruv paneli bo‘limlari"
          className={`hidden lg:flex flex-col airly-glass rounded-[26px] p-3 space-y-3 ${
            sidebarCollapsed ? "lg:col-span-1 items-center" : "lg:col-span-3"
          }`}
        >
          <div className="flex items-center justify-between gap-2 w-full px-1">
            {!sidebarCollapsed && (
              <div className="flex-1">
                <FloatingInput
                  label="Bo‘lim qidirish"
                  size="sm"
                  type="search"
                  leadingIcon={<Search className="w-3.5 h-3.5" aria-hidden="true" />}
                  value={sidebarSearch}
                  onChange={(e) => setSidebarSearch(e.target.value)}
                  clearable
                  onClear={() => setSidebarSearch("")}
                />
              </div>
            )}
            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              aria-label={sidebarCollapsed ? "Menyuni ochish" : "Menyuni yig‘ish"}
              className="p-2 rounded-xl royal-btn-tactile text-[var(--royal-muted)] hover:text-[var(--royal-ink)] cursor-pointer shrink-0"
            >
              {sidebarCollapsed ? (
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="space-y-1 w-full max-h-[72vh] overflow-y-auto pr-0.5">
            {visibleSections.map((item, idx) => {
              const Icon = item.icon;
              const active = activeSection === item.id;
              const prevGroup = idx > 0 ? visibleSections[idx - 1].group : null;
              const showGroupHeader =
                !sidebarCollapsed && !sidebarSearch.trim() && item.group !== prevGroup;
              return (
                <div key={item.id}>
                  {showGroupHeader && (
                    <div className="px-3 pt-2.5 pb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--royal-muted)]">
                      {item.group}
                    </div>
                  )}
                  <button
                    type="button"
                    title={item.label}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                      sidebarCollapsed ? "justify-center px-2" : "text-left"
                    } ${
                      active
                        ? "royal-btn-primary !min-h-0"
                        : "text-[var(--royal-muted)] hover:text-[var(--royal-ink)] hover:bg-[var(--royal-surface-2)]"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {!sidebarCollapsed && (
                      <span className="truncate">
                        <span className="font-mono-num opacity-60 mr-1.5">{item.num}.</span>
                        {item.label}
                      </span>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Active Panel Content */}
        <section
          className={`airly-glass rounded-[26px] p-5 sm:p-7 ${
            sidebarCollapsed ? "lg:col-span-11" : "lg:col-span-9"
          }`}
        >
          {(activeSection === "overview" ||
            activeSection === "test_results" ||
            activeSection === "learning_analytics") && (
            <OwnerOverviewPanel
              section={activeSection}
              configState={configState}
              analytics={analytics}
              auditLogs={auditLogs}
              loadingAnalytics={loadingAnalytics}
              onSelectSection={(id) => setActiveSection(id as ControlSectionId)}
            />
          )}

          {activeSection === "style" && (
            <OwnerStyleGalleryPanel
              draft={configState.draft}
              isOwner={sessionUser.role === "OWNER"}
              previewDraft={previewDraft}
              onEnablePreview={() => setPreviewDraft(true)}
              onPatchDraft={patchDraftConfig}
            />
          )}

          {(activeSection === "design" ||
            activeSection === "rgb_colors" ||
            activeSection === "backgrounds" ||
            activeSection === "media_library" ||
            activeSection === "hero_banners") && (
            <OwnerDesignBackgroundPanel
              section={activeSection}
              draft={configState.draft}
              mediaAssets={mediaAssets}
              onPatchDraft={patchDraftConfig}
              onUploadMedia={uploadMediaFile}
              onDeleteMedia={deleteMediaAsset}
            />
          )}

          {(activeSection === "content_cms" ||
            activeSection === "pages" ||
            activeSection === "navigation" ||
            activeSection === "features" ||
            activeSection === "html_export") && (
            <OwnerCmsNavFeaturesPanel
              section={activeSection}
              draft={configState.draft}
              onPatchDraft={patchDraftConfig}
            />
          )}

          {activeSection === "classes_schedule" && (
            <OwnerClassesSchedulePanel />
          )}

          {(activeSection === "users" ||
            activeSection === "admins" ||
            activeSection === "permissions" ||
            activeSection === "profile_settings" ||
            activeSection === "community_moderation" ||
            activeSection === "subjects" ||
            activeSection === "milliy_sertifikat" ||
            activeSection === "dtm_trening" ||
            activeSection === "harbiy_akademiya" ||
            activeSection === "question_bank" ||
            activeSection === "security" ||
            activeSection === "audit_logs") && (
            <OwnerUsersSubjectsSecurityPanel
              section={activeSection}
              actor={sessionUser}
              users={users}
              auditLogs={auditLogs}
              communityPosts={communityPosts}
              onUpdateUser={handleUpdateUser}
              onDeleteUser={handleDeleteUser}
              onDeleteCommunityPost={handleDeleteCommunityPost}
            />
          )}
        </section>
      </div>
    </div>
  );
}
