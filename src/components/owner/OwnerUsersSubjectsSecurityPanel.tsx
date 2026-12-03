import { useMemo, useState } from "react";
import {
  Award,
  BookOpen,
  Crown,
  Database,
  GraduationCap,
  KeyRound,
  Lock,
  MessageSquare,
  Search,
  Shield,
  Trash2,
  UserCheck,
  Users,
} from "lucide-react";
import { DTM_FACULTY_TRACKS } from "../../data/dtmFaculties";
import { MILLIY_SERTIFIKAT_MODULES } from "../../data/milliySertifikat";
import { CATEGORY_META, QUESTION_BANK } from "../../data/questions";
import { WEAPON_TICKETS } from "../../data/weapons";
import type {
  AuditLogEntry,
  CommunityPost,
  PermissionKey,
  SessionUserDto,
  UserRole,
} from "../../types/platform";
import { FloatingInput } from "../ui/FloatingInput";
import { SwitchControl } from "../ui/SwitchControl";
import { ALL_PERMISSION_KEYS, PERMISSION_LABELS } from "../../utils/platformConfig";

interface OwnerUsersSubjectsSecurityPanelProps {
  section:
    | "users"
    | "admins"
    | "permissions"
    | "profile_settings"
    | "community_moderation"
    | "subjects"
    | "milliy_sertifikat"
    | "dtm_trening"
    | "harbiy_akademiya"
    | "question_bank"
    | "security"
    | "audit_logs";
  actor: SessionUserDto;
  users: SessionUserDto[];
  auditLogs: AuditLogEntry[];
  communityPosts?: CommunityPost[];
  onUpdateUser: (
    userId: string,
    patch: { role?: UserRole; status?: "active" | "suspended"; permissions?: Record<string, boolean> }
  ) => Promise<{ ok: boolean; error?: string }>;
  onDeleteUser: (userId: string) => Promise<{ ok: boolean; error?: string }>;
  onDeleteCommunityPost?: (postId: string) => Promise<{ ok: boolean; error?: string }>;
}

const COMMUNITY_TOPIC_LABELS: Record<string, string> = {
  umumiy: "Umumiy",
  harbiy: "Akademik Modullar",
  dtm: "DTM Trening",
  sertifikat: "Milliy Sertifikat",
  maslahat: "Tavsiyalar",
};

export function OwnerUsersSubjectsSecurityPanel({
  section,
  actor,
  users,
  auditLogs,
  communityPosts = [],
  onUpdateUser,
  onDeleteUser,
  onDeleteCommunityPost,
}: OwnerUsersSubjectsSecurityPanelProps) {
  const [userSearch, setUserSearch] = useState("");
  const [questionSearch, setQuestionSearch] = useState("");
  const [communitySearch, setCommunitySearch] = useState("");
  const [selectedAdminId, setSelectedAdminId] = useState<string>("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const flash = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(null), 2600);
  };

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.username.toLowerCase().includes(q) ||
        u.fullName.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q)
    );
  }, [users, userSearch]);

  const adminUsers = useMemo(
    () => users.filter((u) => u.role === "ADMIN" || u.role === "OWNER"),
    [users]
  );

  const selectedAdmin =
    users.find((u) => u.id === selectedAdminId) ??
    adminUsers.find((u) => u.role === "ADMIN") ??
    users[0];

  const filteredQuestions = useMemo(() => {
    const q = questionSearch.trim().toLowerCase();
    const list = q
      ? QUESTION_BANK.filter(
          (item) =>
            item.q.toLowerCase().includes(q) ||
            item.id.toLowerCase().includes(q) ||
            item.cat.toLowerCase().includes(q)
        )
      : QUESTION_BANK;
    return list.slice(0, 30);
  }, [questionSearch]);

  const filteredPosts = useMemo(() => {
    const q = communitySearch.trim().toLowerCase();
    if (!q) return communityPosts;
    return communityPosts.filter(
      (post) =>
        post.title.toLowerCase().includes(q) ||
        post.content.toLowerCase().includes(q) ||
        post.authorName.toLowerCase().includes(q) ||
        post.authorUsername.toLowerCase().includes(q)
    );
  }, [communityPosts, communitySearch]);

  return (
    <div className="space-y-6">
      {feedback && (
        <div
          role="status"
          className="rounded-xl border border-[var(--royal-gold-line)] bg-[var(--royal-surface-2)] px-4 py-2.5 text-xs font-bold text-[var(--royal-gold)]"
        >
          {feedback}
        </div>
      )}

      {/* USERS & ADMINS */}
      {(section === "users" || section === "admins") && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--royal-border)] pb-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)] flex items-center gap-2">
                {section === "admins" ? (
                  <Crown className="w-5 h-5 text-[var(--royal-gold)]" aria-hidden="true" />
                ) : (
                  <Users className="w-5 h-5 text-[var(--royal-neon-accent)]" aria-hidden="true" />
                )}
                <span>
                  {section === "admins"
                    ? "Administratorlar va Rol Boshqaruvi"
                    : `Foydalanuvchilar Ro‘yxati (${users.length} ta)`}
                </span>
              </h2>
              <p className="text-xs text-[var(--royal-muted)] mt-0.5">
                @alpha OWNER hisobi himoyalangan va o‘chirilishi yoki pasaytirilishi mumkin emas.
              </p>
            </div>
            <FloatingInput
              type="search"
              label="Foydalanuvchi qidirish"
              size="sm"
              leadingIcon={<Search className="w-4 h-4" />}
              clearable
              containerClassName="w-full sm:w-64"
              value={userSearch}
              onClear={() => setUserSearch("")}
              onChange={(e) => setUserSearch(e.target.value)}
            />
          </div>

          <div className="space-y-3">
            {(section === "admins"
              ? filteredUsers.filter((u) => u.role === "OWNER" || u.role === "ADMIN")
              : filteredUsers
            ).map((u) => {
              const isImmutableOwner = u.role === "OWNER" && u.username === "alpha";
              return (
                <div
                  key={u.id}
                  className="royal-card rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-sm font-bold text-[var(--royal-ink)]">
                        {u.fullName}
                      </span>
                      <span className="font-mono-num text-xs font-bold text-[var(--royal-neon-accent)]">
                        @{u.username}
                      </span>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-mono-num font-bold border border-[var(--royal-border)] bg-[var(--royal-surface-2)] text-[var(--royal-gold)]">
                        {u.role}
                      </span>
                      <span
                        className={`text-[10px] font-bold ${
                          u.status === "active"
                            ? "text-[var(--royal-ok)]"
                            : "text-[var(--royal-bad)]"
                        }`}
                      >
                        {u.status === "active" ? "Faol" : "To‘xtatilgan"}
                      </span>
                    </div>
                    <div className="text-[11px] font-mono-num text-[var(--royal-muted)]">
                      Urinishlar: {u.attemptsCount} · O‘rtacha: {u.averagePct}% · Yo‘nalish:{" "}
                      {u.targetTrack}
                    </div>
                  </div>

                  {!isImmutableOwner && actor.role === "OWNER" ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={async () => {
                          const nextRole: UserRole = u.role === "ADMIN" ? "USER" : "ADMIN";
                          const res = await onUpdateUser(u.id, { role: nextRole });
                          flash(
                            res.ok
                              ? `@${u.username} roli ${nextRole} ga o‘zgartirildi`
                              : res.error ?? "Xatolik"
                          );
                        }}
                        className="px-3 py-1.5 rounded-xl royal-btn-outline text-xs font-bold text-[var(--royal-ink)] cursor-pointer"
                      >
                        {u.role === "ADMIN" ? "USER ga tushirish" : "ADMIN tayinlash"}
                      </button>

                      <button
                        type="button"
                        onClick={async () => {
                          const nextStatus = u.status === "active" ? "suspended" : "active";
                          const res = await onUpdateUser(u.id, { status: nextStatus });
                          flash(
                            res.ok
                              ? `@${u.username} holati yangilandi`
                              : res.error ?? "Xatolik"
                          );
                        }}
                        className="px-3 py-1.5 rounded-xl royal-btn-tactile text-xs font-bold text-[var(--royal-gold)] cursor-pointer"
                      >
                        {u.status === "active" ? "Bloklash" : "Faollashtirish"}
                      </button>

                      <button
                        type="button"
                        onClick={async () => {
                          const res = await onDeleteUser(u.id);
                          flash(
                            res.ok ? `@${u.username} o‘chirildi` : res.error ?? "Xatolik"
                          );
                        }}
                        className="p-2 rounded-xl text-[var(--royal-bad)] hover:bg-[var(--royal-bad-bg)] cursor-pointer"
                        aria-label={`@${u.username} ni o‘chirish`}
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <span className="text-[11px] font-mono-num text-[var(--royal-muted)]">
                      {isImmutableOwner ? "Himoyalangan OWNER" : "Faqat OWNER o‘zgartiradi"}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PERMISSIONS */}
      {section === "permissions" && (
        <div className="space-y-4">
          <div className="border-b border-[var(--royal-border)] pb-4">
            <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)] flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-[var(--royal-gold)]" aria-hidden="true" />
              <span>Admin Ruxsatlari Matritsasi (RBAC)</span>
            </h2>
            <p className="text-xs text-[var(--royal-muted)] mt-0.5">
              Faqat OWNER administratorlar uchun alohida 13 ta ruxsatni yoqib-o‘chira oladi.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {users
              .filter((u) => !(u.role === "OWNER" && u.username === "alpha"))
              .map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => setSelectedAdminId(u.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                    selectedAdmin?.id === u.id
                      ? "royal-btn-primary !min-h-0"
                      : "royal-btn-tactile text-[var(--royal-ink)]"
                  }`}
                >
                  @{u.username} ({u.role})
                </button>
              ))}
          </div>

          {selectedAdmin && selectedAdmin.role !== "OWNER" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {ALL_PERMISSION_KEYS.map((key: PermissionKey) => (
                <SwitchControl
                  key={key}
                  label={PERMISSION_LABELS[key].title}
                  description={PERMISSION_LABELS[key].description}
                  disabled={actor.role !== "OWNER"}
                  checked={Boolean(selectedAdmin.permissions[key])}
                  onChange={async (checked) => {
                    const res = await onUpdateUser(selectedAdmin.id, {
                      permissions: {
                        ...selectedAdmin.permissions,
                        [key]: checked,
                      },
                    });
                    flash(res.ok ? "Ruxsat yangilandi" : res.error ?? "Ruxsat xatosi");
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="royal-card rounded-2xl p-5 text-xs text-[var(--royal-muted)]">
              Ruxsatlarni sozlash uchun yuqoridan ADMIN yoki USER hisobini tanlang.
            </div>
          )}
        </div>
      )}

      {/* PROFILE GLOBAL POLICY */}
      {section === "profile_settings" && (
        <div className="royal-card rounded-2xl p-6 space-y-3">
          <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)] flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-[var(--royal-neon-accent)]" aria-hidden="true" />
            <span>Profil Tizimi Standartlari</span>
          </h2>
          <p className="text-xs sm:text-sm text-[var(--royal-muted)] leading-relaxed">
            Har bir foydalanuvchi o‘z kabinetida ism, familiya, taxallus, @username, avatar
            kadrlash (zoom/offset), muqova rasmi, maxfiylik kalitlari va parolini server orqali
            xavfsiz boshqara oladi. Avatar yuklash limiti: 3 MB (JPEG/PNG/WebP/GIF).
          </p>
        </div>
      )}

      {/* COMMUNITY MODERATION */}
      {section === "community_moderation" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--royal-border)] pb-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)] flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-[var(--royal-neon-accent)]" aria-hidden="true" />
                <span>Hamjamiyat Moderatsiyasi ({communityPosts.length} ta)</span>
              </h2>
              <p className="text-xs text-[var(--royal-muted)] mt-0.5">
                Talabalar forumidagi muhokamalarni ko‘rib chiqish va nomaqbul yozuvlarni o‘chirish.
              </p>
            </div>
            <FloatingInput
              type="search"
              label="Muhokama qidirish"
              size="sm"
              leadingIcon={<Search className="w-4 h-4" />}
              clearable
              containerClassName="w-full sm:w-64"
              value={communitySearch}
              onClear={() => setCommunitySearch("")}
              onChange={(e) => setCommunitySearch(e.target.value)}
            />
          </div>

          {filteredPosts.length === 0 ? (
            <div className="royal-card rounded-2xl p-6 text-center text-xs sm:text-sm text-[var(--royal-muted)]">
              {communityPosts.length === 0
                ? "Hozircha hamjamiyatda muhokamalar yo‘q."
                : "Qidiruv bo‘yicha mos muhokamalar topilmadi."}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredPosts.map((post) => (
                <div
                  key={post.id}
                  className="royal-card rounded-2xl p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                >
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border border-[var(--royal-border)] bg-[var(--royal-surface-2)] text-[var(--royal-gold)]">
                        {COMMUNITY_TOPIC_LABELS[post.topic] ?? post.topic}
                      </span>
                      <span className="font-display text-sm font-bold text-[var(--royal-ink)]">
                        {post.title}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--royal-muted)] line-clamp-2 leading-relaxed">
                      {post.content}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono-num text-[var(--royal-muted)]">
                      <span className="text-[var(--royal-neon-accent)] font-semibold">
                        {post.authorName} (@{post.authorUsername})
                      </span>
                      <span>{post.replies.length} ta javob</span>
                      <span>{post.likedByIds.length} ta ijobiy baho</span>
                      <span>{new Date(post.createdAt).toLocaleString("uz-UZ")}</span>
                    </div>
                  </div>

                  {onDeleteCommunityPost && (
                    <button
                      type="button"
                      onClick={async () => {
                        const res = await onDeleteCommunityPost(post.id);
                        flash(
                          res.ok
                            ? `"${post.title}" muhokamasi o‘chirildi`
                            : res.error ?? "O‘chirishda xatolik"
                        );
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-[var(--royal-bad)] hover:bg-[var(--royal-bad-bg)] border border-transparent hover:border-[var(--royal-bad)]/30 shrink-0 cursor-pointer"
                      aria-label={`"${post.title}" muhokamasini o‘chirish`}
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>O‘chirish</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ACADEMIC SUBJECTS & TRACKS */}
      {(section === "subjects" ||
        section === "milliy_sertifikat" ||
        section === "dtm_trening" ||
        section === "harbiy_akademiya") && (
        <div className="space-y-4">
          <div className="border-b border-[var(--royal-border)] pb-4">
            <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)] flex items-center gap-2">
              {section === "milliy_sertifikat" ? (
                <Award className="w-5 h-5 text-[var(--royal-gold)]" aria-hidden="true" />
              ) : section === "dtm_trening" ? (
                <GraduationCap className="w-5 h-5 text-[var(--royal-neon-accent)]" aria-hidden="true" />
              ) : section === "harbiy_akademiya" ? (
                <Shield className="w-5 h-5 text-[var(--royal-gold)]" aria-hidden="true" />
              ) : (
                <BookOpen className="w-5 h-5 text-[var(--royal-neon-accent)]" aria-hidden="true" />
              )}
              <span>
                {section === "milliy_sertifikat"
                  ? `Milliy Sertifikat (${MILLIY_SERTIFIKAT_MODULES.length} modul × 500 savol = 12 500)`
                  : section === "dtm_trening"
                    ? `DTM Trening (${DTM_FACULTY_TRACKS.length} fakultet × 500 savol = 6 000)`
                    : section === "harbiy_akademiya"
                      ? `Akademik Modullar (${QUESTION_BANK.length} umumiy + 1 800 texnik savollar)`
                      : "O‘quv Fanlari Katalogi"}
              </span>
            </h2>
          </div>

          {section === "milliy_sertifikat" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {MILLIY_SERTIFIKAT_MODULES.map((m) => (
                <div key={m.id} className="royal-card rounded-2xl p-4 space-y-1">
                  <div className="text-xs font-bold text-[var(--royal-ink)]">{m.title}</div>
                  <div className="text-[11px] font-mono-num text-[var(--royal-gold)]">
                    500 ta mavzulashtirilgan savol
                  </div>
                </div>
              ))}
            </div>
          )}

          {section === "dtm_trening" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {DTM_FACULTY_TRACKS.map((f) => (
                <div key={f.id} className="royal-card rounded-2xl p-4 space-y-1">
                  <div className="text-xs font-bold text-[var(--royal-ink)]">{f.title}</div>
                  <div className="text-[11px] font-mono-num text-[var(--royal-neon-accent)]">
                    500 ta yo‘nalish savoli
                  </div>
                </div>
              ))}
            </div>
          )}

          {(section === "harbiy_akademiya" || section === "subjects") && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {Object.entries(CATEGORY_META).map(([key, meta]) => (
                <div key={key} className="royal-card rounded-2xl p-4 space-y-1">
                  <div className="text-xs font-bold text-[var(--royal-ink)]">{meta.label}</div>
                  <div className="text-[11px] font-mono-num text-[var(--royal-gold)]">
                    {QUESTION_BANK.filter((q) => q.cat === key).length} ta tasdiqlangan savol
                  </div>
                </div>
              ))}
              <div className="royal-card rounded-2xl p-4 space-y-1">
                <div className="text-xs font-bold text-[var(--royal-ink)]">
                  Texnik Modullar ({WEAPON_TICKETS.length} bilet)
                </div>
                <div className="text-[11px] font-mono-num text-[var(--royal-neon-accent)]">
                  1 800 ta texnik modul savoli
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* QUESTION BANK INSPECTOR */}
      {section === "question_bank" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--royal-border)] pb-4">
            <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)] flex items-center gap-2">
              <Database className="w-5 h-5 text-[var(--royal-neon-accent)]" aria-hidden="true" />
              <span>Savollar Bazasi Inspektori</span>
            </h2>
            <FloatingInput
              type="search"
              label="Savol matni yoki ID..."
              size="sm"
              leadingIcon={<Search className="w-4 h-4" />}
              clearable
              containerClassName="w-full sm:w-72"
              value={questionSearch}
              onClear={() => setQuestionSearch("")}
              onChange={(e) => setQuestionSearch(e.target.value)}
            />
          </div>

          <div className="space-y-2.5">
            {filteredQuestions.map((item) => (
              <div key={item.id} className="royal-card rounded-2xl p-4 text-xs space-y-1">
                <div className="flex items-center justify-between gap-2 font-mono-num text-[11px] text-[var(--royal-gold)]">
                  <span>{item.id}</span>
                  <span>{item.cat}</span>
                </div>
                <div className="font-semibold text-[var(--royal-ink)]">{item.q}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECURITY & AUDIT LOGS */}
      {(section === "security" || section === "audit_logs") && (
        <div className="space-y-4">
          <div className="border-b border-[var(--royal-border)] pb-4">
            <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)] flex items-center gap-2">
              <Lock className="w-5 h-5 text-[var(--royal-ok)]" aria-hidden="true" />
              <span>
                {section === "security"
                  ? "Xavfsizlik Arxitekturasi"
                  : `Audit Jurnali (${auditLogs.length} ta yozuv)`}
              </span>
            </h2>
          </div>

          {section === "security" && (
            <div className="royal-card rounded-2xl p-5 space-y-2 text-xs text-[var(--royal-ink)] leading-relaxed">
              <div>• Parollar: 16-bayt tasodifiy salt bilan scryptSync va timingSafeEqual</div>
              <div>• Sessiya tokenlari: HttpOnly cookie + HMAC-SHA256 imzolangan token</div>
              <div>• Yuklangan rasmlar: JPEG/PNG/WebP/GIF magic-byte tekshiruvi, 3 MB limit</div>
              <div>• @alpha OWNER hisobi o‘zgarmas va ADMIN tomonidan o‘chirilishi mumkin emas</div>
            </div>
          )}

          <div className="royal-card rounded-2xl p-5 overflow-x-auto">
            <h3 className="font-display text-base font-bold text-[var(--royal-ink)] mb-3">
              Oxirgi xavfsizlik va boshqaruv harakatlari
            </h3>
            {auditLogs.length === 0 ? (
              <p className="text-xs text-[var(--royal-muted)]">Audit yozuvlari mavjud emas.</p>
            ) : (
              <div className="divide-y divide-[var(--royal-border)]/60 text-xs">
                {auditLogs.slice(0, 40).map((log) => (
                  <div key={log.id} className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="font-mono-num font-bold text-[var(--royal-neon-accent)]">
                        @{log.actorUsername}
                      </span>{" "}
                      <span className="text-[var(--royal-gold)] font-mono-num">
                        [{log.action}]
                      </span>{" "}
                      <span className="text-[var(--royal-ink)]">{log.summary}</span>
                    </div>
                    <span className="text-[11px] font-mono-num text-[var(--royal-muted)] shrink-0">
                      {new Date(log.timestamp).toLocaleString("uz-UZ")}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
