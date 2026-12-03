import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  BookOpen,
  Compass,
  GraduationCap,
  Heart,
  Medal,
  MessageSquare,
  Plus,
  Search,
  Send,
  Shield,
  Users,
} from "lucide-react";
import { usePlatformConfig } from "../contexts/PlatformConfigContext";
import type {
  CommunityPost,
  CommunityTopic,
  SessionUserDto,
} from "../types/platform";
import type { AppView } from "../types/quiz";

interface CommunityViewProps {
  sessionUser: SessionUserDto | null;
  onNavigate: (view: AppView) => void;
  onOpenAuth: (tab: "login" | "register" | "owner-setup") => void;
}

const TOPIC_OPTIONS: ReadonlyArray<{
  id: CommunityTopic | "all";
  label: string;
  icon: typeof Compass;
}> = [
  { id: "all", label: "Barchasi", icon: Compass },
  { id: "umumiy", label: "Umumiy", icon: MessageSquare },
  { id: "akademik", label: "Akademik Modullar", icon: Shield },
  { id: "dtm", label: "DTM Trening", icon: GraduationCap },
  { id: "sertifikat", label: "Milliy Sertifikat", icon: Medal },
  { id: "maslahat", label: "Maslahatlar", icon: BookOpen },
];

const TOPIC_LABELS: Record<CommunityTopic, string> = {
  umumiy: "Umumiy",
  akademik: "Akademik Modullar",
  dtm: "DTM Trening",
  sertifikat: "Milliy Sertifikat",
  maslahat: "Maslahatlar",
};

function formatPostTime(ts: number): string {
  try {
    const d = new Date(ts);
    const day = String(d.getDate()).padStart(2, "0");
    const mon = String(d.getMonth() + 1).padStart(2, "0");
    const hr = String(d.getHours()).padStart(2, "0");
    const min = String(d.getMinutes()).padStart(2, "0");
    return `${day}.${mon}.${d.getFullYear()} · ${hr}:${min}`;
  } catch {
    return "—";
  }
}

function getInitials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? "")
      .join("") || "T"
  );
}

export function CommunityView({
  sessionUser,
  onNavigate,
  onOpenAuth,
}: CommunityViewProps) {
  const { authHeaders } = usePlatformConfig();
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<CommunityTopic | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  // New discussion form state
  const [composerOpen, setComposerOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [topic, setTopic] = useState<CommunityTopic>("umumiy");
  const [content, setContent] = useState("");
  const [guestName, setGuestName] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Thread replies state
  const [expandedPostIds, setExpandedPostIds] = useState<Record<string, boolean>>({});
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [replySubmittingId, setReplySubmittingId] = useState<string | null>(null);
  const [replyErrorById, setReplyErrorById] = useState<Record<string, string>>({});

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const resp = await fetch("/api/community/posts", {
        credentials: "include",
        headers: authHeaders(),
      });
      if (!resp.ok) {
        throw new Error("Hamjamiyat xabarlarini yuklashda xatolik.");
      }
      const data = (await resp.json()) as { posts?: CommunityPost[] };
      setPosts(Array.isArray(data.posts) ? data.posts : []);
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : "Hamjamiyat ma’lumotlarini yuklab bo‘lmadi."
      );
    } finally {
      setLoading(false);
    }
  }, [authHeaders]);

  useEffect(() => {
    void fetchPosts();
  }, [fetchPosts]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      if (selectedTopic !== "all" && post.topic !== selectedTopic) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.content.toLowerCase().includes(q) ||
        post.authorName.toLowerCase().includes(q)
      );
    });
  }, [posts, selectedTopic, searchQuery]);

  const totalRepliesCount = useMemo(
    () => posts.reduce((sum, p) => sum + p.replies.length, 0),
    [posts]
  );

  const handleCreatePost = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    if (cleanTitle.length < 3) {
      setFormError("Mavzu sarlavhasi kamida 3 ta belgidan iborat bo‘lsin.");
      return;
    }
    if (cleanContent.length < 5) {
      setFormError("Muhokama matni kamida 5 ta belgidan iborat bo‘lsin.");
      return;
    }

    setSubmitting(true);
    try {
      const resp = await fetch("/api/community/posts", {
        method: "POST",
        credentials: "include",
        headers: authHeaders(),
        body: JSON.stringify({
          title: cleanTitle,
          topic,
          content: cleanContent,
          authorName: sessionUser?.fullName || guestName.trim() || undefined,
        }),
      });
      const data = (await resp.json()) as { post?: CommunityPost; error?: string };
      if (!resp.ok || !data.post) {
        throw new Error(data.error || "Muhokama yaratishda xatolik yuz berdi.");
      }
      setPosts((prev) => [data.post!, ...prev.filter((p) => p.id !== data.post!.id)]);
      setTitle("");
      setContent("");
      setComposerOpen(false);
      setExpandedPostIds((prev) => ({ ...prev, [data.post!.id]: true }));
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Serverga ulanishda xatolik yuz berdi."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleLike = async (postId: string) => {
    try {
      const resp = await fetch(
        `/api/community/posts/${encodeURIComponent(postId)}/like`,
        {
          method: "POST",
          credentials: "include",
          headers: authHeaders(),
        }
      );
      if (!resp.ok) return;
      const data = (await resp.json()) as { post?: CommunityPost };
      if (data.post) {
        setPosts((prev) => prev.map((p) => (p.id === postId ? data.post! : p)));
      }
    } catch {
      // ignore offline like failure
    }
  };

  const handleSubmitReply = async (e: FormEvent, postId: string) => {
    e.preventDefault();
    const text = (replyDrafts[postId] ?? "").trim();
    if (text.length < 2) {
      setReplyErrorById((prev) => ({
        ...prev,
        [postId]: "Javob kamida 2 ta belgidan iborat bo‘lishi kerak.",
      }));
      return;
    }
    setReplySubmittingId(postId);
    setReplyErrorById((prev) => {
      const next = { ...prev };
      delete next[postId];
      return next;
    });
    try {
      const resp = await fetch(
        `/api/community/posts/${encodeURIComponent(postId)}/reply`,
        {
          method: "POST",
          credentials: "include",
          headers: authHeaders(),
          body: JSON.stringify({
            content: text,
            authorName: sessionUser?.fullName || guestName.trim() || undefined,
          }),
        }
      );
      const data = (await resp.json()) as { post?: CommunityPost; error?: string };
      if (!resp.ok || !data.post) {
        throw new Error(data.error || "Javob yuborishda xatolik.");
      }
      setPosts((prev) => prev.map((p) => (p.id === postId ? data.post! : p)));
      setReplyDrafts((prev) => ({ ...prev, [postId]: "" }));
    } catch (err) {
      setReplyErrorById((prev) => ({
        ...prev,
        [postId]:
          err instanceof Error ? err.message : "Javobni saqlashda xatolik yuz berdi.",
      }));
    } finally {
      setReplySubmittingId(null);
    }
  };

  const viewerActorId = sessionUser?.id ?? "guest";

  return (
    <div className="space-y-7">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--royal-border)]">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate("platform")}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl royal-btn-tactile text-xs font-semibold text-[var(--royal-ink)] whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[var(--royal-gold)]" aria-hidden="true" />
            <span>Asosiy sahifa</span>
          </button>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--royal-gold)]">
            Talabalar Hamjamiyati
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          {!sessionUser && (
            <button
              type="button"
              onClick={() => onOpenAuth("login")}
              className="px-3.5 py-2 rounded-xl royal-btn-tactile text-xs font-semibold text-[var(--royal-ink)] whitespace-nowrap cursor-pointer"
            >
              Hisobga kirish
            </button>
          )}
          <button
            type="button"
            data-testid="community-new-post-btn"
            onClick={() => setComposerOpen((open) => !open)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl royal-btn-primary text-xs font-semibold whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Yangi muhokama</span>
          </button>
        </div>
      </div>

      {/* Editorial Community Intro */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="royal-card rounded-3xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
      >
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--royal-neon-accent)]">
            <Users className="w-4 h-4" aria-hidden="true" />
            <span>O‘quv Hamjamiyati</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--royal-ink)] leading-tight">
            Savol-javob, tajriba almashish va akademik muhokamalar
          </h1>
          <p className="text-sm text-[var(--royal-muted)] leading-relaxed">
            Akademik Modullar, DTM Trening va Milliy Sertifikat tayyorgarligi bo‘yicha
            savollaringizni bering, yechim usullarini bo‘lishing va boshqa o‘quvchilar bilan
            fikr almashing.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 shrink-0">
          <div className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/85 px-4 py-3 text-center">
            <div className="font-mono-num text-2xl font-bold text-[var(--royal-ink)]">
              {posts.length}
            </div>
            <div className="text-[11px] font-medium text-[var(--royal-muted)]">
              Faol mavzular
            </div>
          </div>
          <div className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/85 px-4 py-3 text-center">
            <div className="font-mono-num text-2xl font-bold text-[var(--royal-gold)]">
              {totalRepliesCount}
            </div>
            <div className="text-[11px] font-medium text-[var(--royal-muted)]">
              Jami javoblar
            </div>
          </div>
        </div>
      </motion.section>

      {/* New Post Composer */}
      {composerOpen && (
        <motion.form
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleCreatePost}
          className="royal-card rounded-3xl p-5 sm:p-6 space-y-4 border-[var(--royal-gold-line)]/55"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-[var(--royal-ink)]">
              Yangi muhokama ochish
            </h2>
            <button
              type="button"
              onClick={() => setComposerOpen(false)}
              className="text-xs font-semibold text-[var(--royal-muted)] hover:text-[var(--royal-ink)] cursor-pointer"
            >
              Bekor qilish
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
            <div className="md:col-span-7 space-y-1.5">
              <label
                htmlFor="community-post-title"
                className="block text-xs font-semibold text-[var(--royal-ink)]"
              >
                Mavzu sarlavhasi
              </label>
              <input
                id="community-post-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Masalan: DTM matematika logarifmlar bo‘yicha tezkor usul"
                maxLength={140}
                className="w-full h-11 px-3.5 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] text-sm text-[var(--royal-ink)] placeholder:text-[var(--royal-muted)] focus:outline-none focus:border-[var(--royal-gold-line)]"
              />
            </div>

            <div className="md:col-span-5 space-y-1.5">
              <label
                htmlFor="community-post-topic"
                className="block text-xs font-semibold text-[var(--royal-ink)]"
              >
                Yo‘nalish
              </label>
              <select
                id="community-post-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value as CommunityTopic)}
                className="w-full h-11 px-3.5 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] text-sm font-medium text-[var(--royal-ink)] focus:outline-none focus:border-[var(--royal-gold-line)]"
              >
                {(Object.keys(TOPIC_LABELS) as CommunityTopic[]).map((key) => (
                  <option key={key} value={key}>
                    {TOPIC_LABELS[key]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {!sessionUser && (
            <div className="space-y-1.5">
              <label
                htmlFor="community-guest-name"
                className="block text-xs font-semibold text-[var(--royal-ink)]"
              >
                Ismingiz (ixtiyoriy)
              </label>
              <input
                id="community-guest-name"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Masalan: Azizbek (yoki bo‘sh qoldiring)"
                maxLength={60}
                className="w-full h-10 px-3.5 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] text-sm text-[var(--royal-ink)] placeholder:text-[var(--royal-muted)] focus:outline-none focus:border-[var(--royal-gold-line)]"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="community-post-content"
              className="block text-xs font-semibold text-[var(--royal-ink)]"
            >
              Savol yoki fikringiz
            </label>
            <textarea
              id="community-post-content"
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Savolingiz tafsilotlarini yoki o‘zingiz sinagan samarali tayyorgarlik usulini yozing..."
              maxLength={2000}
              className="w-full p-3.5 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] text-sm text-[var(--royal-ink)] placeholder:text-[var(--royal-muted)] focus:outline-none focus:border-[var(--royal-gold-line)]"
            />
          </div>

          {formError && (
            <div
              role="alert"
              className="rounded-xl border border-[var(--royal-bad)] bg-[var(--royal-bad-bg)] px-3.5 py-2.5 text-xs font-semibold text-[var(--royal-bad)]"
            >
              {formError}
            </div>
          )}

          <div className="flex justify-end gap-2.5">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl royal-btn-primary text-xs sm:text-sm font-semibold cursor-pointer disabled:opacity-60"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{submitting ? "Joylanmoqda..." : "Muhokamani joylash"}</span>
            </button>
          </div>
        </motion.form>
      )}

      {/* Topic Filter Tabs & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Hamjamiyat mavzulari"
          className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface)]/85"
        >
          {TOPIC_OPTIONS.map((item) => {
            const Icon = item.icon;
            const active = selectedTopic === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedTopic(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  active
                    ? "royal-btn-primary !min-h-0"
                    : "royal-btn-ghost text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <label htmlFor="community-search" className="sr-only">
            Muhokamalardan qidirish
          </label>
          <Search
            className="w-4 h-4 text-[var(--royal-muted)] absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            id="community-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Mavzu yoki kalit so‘z qidiring..."
            className="w-full h-10 pl-10 pr-3.5 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface)] text-xs sm:text-sm text-[var(--royal-ink)] placeholder:text-[var(--royal-muted)] focus:outline-none focus:border-[var(--royal-gold-line)]"
          />
        </div>
      </div>

      {/* Discussions List */}
      {loading ? (
        <div className="royal-card rounded-3xl p-8 text-center text-sm text-[var(--royal-muted)]">
          Muhokamalar yuklanmoqda...
        </div>
      ) : loadError ? (
        <div
          role="alert"
          className="royal-card rounded-3xl p-6 text-center space-y-3 border-[var(--royal-bad)]/60"
        >
          <p className="text-sm font-semibold text-[var(--royal-bad)]">{loadError}</p>
          <button
            type="button"
            onClick={() => void fetchPosts()}
            className="px-4 py-2 rounded-xl royal-btn-tactile text-xs font-semibold text-[var(--royal-ink)] cursor-pointer"
          >
            Qayta urinish
          </button>
        </div>
      ) : filteredPosts.length === 0 ? (
        <section
          aria-label="Hozircha muhokamalar yo‘q"
          className="royal-card rounded-3xl p-8 sm:p-10 text-center space-y-4"
        >
          <div className="w-14 h-14 mx-auto rounded-2xl border border-[var(--royal-gold-line)]/45 bg-[var(--royal-surface-2)] flex items-center justify-center">
            <MessageSquare className="w-6 h-6 text-[var(--royal-gold)]" aria-hidden="true" />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h2 className="font-display text-xl font-bold text-[var(--royal-ink)]">
              {posts.length === 0
                ? "Hozircha muhokamalar yo‘q"
                : "Qidiruv bo‘yicha mos mavzu topilmadi"}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--royal-muted)] leading-relaxed">
              {posts.length === 0
                ? "Birinchi savol yoki tayyorgarlik bo‘yicha tajribangizni hamjamiyat bilan bo‘lishing."
                : "Boshqa yo‘nalishni tanlang yoki qidiruv so‘zini o‘zgartiring."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              if (posts.length === 0) setComposerOpen(true);
              else {
                setSelectedTopic("all");
                setSearchQuery("");
              }
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl royal-btn-primary text-xs sm:text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>
              {posts.length === 0
                ? "Birinchi muhokamani boshlash"
                : "Barcha mavzularni ko‘rsatish"}
            </span>
          </button>
        </section>
      ) : (
        <div className="space-y-4" data-testid="community-posts-list">
          {filteredPosts.map((post) => {
            const expanded = Boolean(expandedPostIds[post.id]);
            const likedByViewer = post.likedByIds.includes(viewerActorId);
            const replyErr = replyErrorById[post.id];

            return (
              <article
                key={post.id}
                className="royal-card rounded-3xl p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full royal-btn-icon shrink-0 font-display text-xs font-bold text-[var(--royal-ink)] overflow-hidden">
                      {post.authorAvatarUrl ? (
                        <img
                          src={post.authorAvatarUrl}
                          alt={post.authorName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span>{getInitials(post.authorName)}</span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-semibold text-[var(--royal-ink)] truncate">
                          {post.authorName}
                        </span>
                        <span aria-hidden="true" className="text-[var(--royal-muted)]">·</span>
                        <span className="font-mono-num text-[var(--royal-neon-accent)]">
                          @{post.authorUsername}
                        </span>
                        {post.authorRole !== "USER" && (
                          <>
                            <span aria-hidden="true" className="text-[var(--royal-muted)]">·</span>
                            <span className="font-mono-num text-[11px] font-semibold text-[var(--royal-gold)]">
                              {post.authorRole}
                            </span>
                          </>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--royal-muted)] mt-0.5">
                        <span className="font-semibold text-[var(--royal-gold)]">
                          {TOPIC_LABELS[post.topic] ?? post.topic}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num">{formatPostTime(post.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h2 className="font-display text-lg font-bold text-[var(--royal-ink)] leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[var(--royal-muted)] leading-relaxed whitespace-pre-line">
                    {post.content}
                  </p>
                </div>

                {/* Actions Footer */}
                <div className="pt-3 border-t border-[var(--royal-border)]/70 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => void handleToggleLike(post.id)}
                    aria-pressed={likedByViewer}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      likedByViewer
                        ? "bg-[var(--btn-grad-from)]/16 text-[var(--royal-neon-accent)] border border-[var(--btn-grad-from)]/45"
                        : "royal-btn-tactile !min-h-0 text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${likedByViewer ? "fill-current" : ""}`}
                      aria-hidden="true"
                    />
                    <span className="font-mono-num">{post.likedByIds.length}</span>
                    <span>Foydali</span>
                  </button>

                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() =>
                      setExpandedPostIds((prev) => ({ ...prev, [post.id]: !expanded }))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl royal-btn-tactile !min-h-0 text-xs font-semibold text-[var(--royal-ink)] cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[var(--royal-gold)]" aria-hidden="true" />
                    <span className="font-mono-num">{post.replies.length}</span>
                    <span>Javoblar</span>
                  </button>
                </div>

                {/* Replies Thread */}
                {expanded && (
                  <div className="pt-3 space-y-3 border-t border-[var(--royal-border)]/60">
                    {post.replies.length > 0 && (
                      <div className="space-y-2.5 pl-3 sm:pl-4 border-l border-[var(--royal-border)]">
                        {post.replies.map((reply) => (
                          <div
                            key={reply.id}
                            className="rounded-2xl bg-[var(--royal-surface-2)]/75 px-3.5 py-2.5 space-y-1"
                          >
                            <div className="flex flex-wrap items-center gap-2 text-[11px]">
                              <span className="font-semibold text-[var(--royal-ink)]">
                                {reply.authorName}
                              </span>
                              <span aria-hidden="true" className="text-[var(--royal-muted)]">·</span>
                              <span className="font-mono-num text-[var(--royal-neon-accent)]">
                                @{reply.authorUsername}
                              </span>
                              <span aria-hidden="true" className="text-[var(--royal-muted)]">·</span>
                              <span className="font-mono-num text-[var(--royal-muted)]">
                                {formatPostTime(reply.createdAt)}
                              </span>
                            </div>
                            <p className="text-xs text-[var(--royal-ink)]/90 leading-relaxed whitespace-pre-line">
                              {reply.content}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    <form
                      onSubmit={(e) => void handleSubmitReply(e, post.id)}
                      className="flex flex-col sm:flex-row gap-2"
                    >
                      <label htmlFor={`reply-${post.id}`} className="sr-only">
                        Javob yozish
                      </label>
                      <input
                        id={`reply-${post.id}`}
                        type="text"
                        value={replyDrafts[post.id] ?? ""}
                        onChange={(e) =>
                          setReplyDrafts((prev) => ({
                            ...prev,
                            [post.id]: e.target.value,
                          }))
                        }
                        placeholder="Fikr yoki yechim yozing..."
                        maxLength={1000}
                        className="flex-1 h-10 px-3.5 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] text-xs sm:text-sm text-[var(--royal-ink)] placeholder:text-[var(--royal-muted)] focus:outline-none focus:border-[var(--royal-gold-line)]"
                      />
                      <button
                        type="submit"
                        disabled={replySubmittingId === post.id}
                        className="inline-flex items-center justify-center gap-1.5 px-4 h-10 rounded-xl royal-btn-primary text-xs font-semibold whitespace-nowrap cursor-pointer disabled:opacity-60"
                      >
                        <Send className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {replySubmittingId === post.id ? "Yuborilmoqda..." : "Javob berish"}
                        </span>
                      </button>
                    </form>

                    {replyErr && (
                      <div
                        role="alert"
                        className="text-xs font-semibold text-[var(--royal-bad)]"
                      >
                        {replyErr}
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
