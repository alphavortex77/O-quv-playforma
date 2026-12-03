import { useEffect, useState, type FormEvent } from "react";
import {
  AtSign,
  CheckCircle2,
  Crown,
  GraduationCap,
  KeyRound,
  Lock,
  LogIn,
  ShieldCheck,
  User,
  UserPlus,
} from "lucide-react";
import { FloatingInput } from "./ui/FloatingInput";
import { Modal } from "./ui/Modal";

const AUTH_SHOWCASE_IMG = "/src/assets/images/airly_platform_sunlit_hero_1795853631725.jpg";

interface AuthModalProps {
  open: boolean;
  initialTab: "login" | "register" | "owner-setup";
  needsOwnerSetup: boolean;
  onClose: () => void;
  onRegister: (input: {
    username: string;
    password: string;
    fullName?: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  onLogin: (input: {
    username: string;
    password: string;
  }) => Promise<{ ok: boolean; error?: string; needsOwnerSetup?: boolean }>;
  onBootstrapOwner: (input: {
    password: string;
    fullName?: string;
  }) => Promise<{ ok: boolean; error?: string }>;
}

export function AuthModal({
  open,
  initialTab,
  needsOwnerSetup,
  onClose,
  onRegister,
  onLogin,
  onBootstrapOwner,
}: AuthModalProps) {
  const [tab, setTab] = useState<"login" | "register" | "owner-setup">(initialTab);
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [touched, setTouched] = useState<{
    username?: boolean;
    password?: boolean;
    confirmPassword?: boolean;
  }>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      setError(null);
      setPassword("");
      setConfirmPassword("");
      setTouched({});
      if (initialTab === "owner-setup") {
        setUsername("alpha");
        setFullName("Alpha");
      }
    }
  }, [open, initialTab]);

  const requiresConfirm = tab === "register" || tab === "owner-setup";
  const passwordsMatch = !requiresConfirm || password === confirmPassword;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setTouched({ username: true, password: true, confirmPassword: true });

    if (tab !== "owner-setup" && username.trim().length < 3) {
      setError("Login kamida 3 ta belgidan iborat bo‘lishi kerak.");
      return;
    }

    const minLen = tab === "owner-setup" ? 6 : 4;
    if (password.length < minLen) {
      setError(`Parol kamida ${minLen} ta belgidan iborat bo‘lishi kerak.`);
      return;
    }

    if (requiresConfirm && password !== confirmPassword) {
      setError("Kiritilgan parollar bir-biriga mos kelmadi.");
      return;
    }

    setSubmitting(true);
    try {
      if (tab === "owner-setup") {
        const res = await onBootstrapOwner({ password, fullName });
        if (!res.ok) {
          setError(res.error ?? "OWNER hisobini faollashtirishda xatolik.");
        } else {
          onClose();
        }
      } else if (tab === "register") {
        const res = await onRegister({ username, password, fullName });
        if (!res.ok) {
          setError(res.error ?? "Ro‘yxatdan o‘tishda xatolik yuz berdi.");
        } else {
          onClose();
        }
      } else {
        const res = await onLogin({ username, password });
        if (!res.ok) {
          if (res.needsOwnerSetup) {
            setTab("owner-setup");
            setUsername("alpha");
            setFullName("Alpha");
          }
          setError(res.error ?? "Kirishda xatolik yuz berdi.");
        } else {
          onClose();
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      maxWidthClass="max-w-3xl"
      ariaLabelledBy="auth-modal-heading"
      icon={<Lock className="w-4 h-4" aria-hidden="true" />}
      eyebrow="O‘quv platformasi · Shaxsiy Kabinet"
    >
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Left Academic Showcase Panel */}
        <div className="hidden md:flex md:col-span-5 relative flex-col justify-between p-6 text-white bg-[#0b1326] overflow-hidden border-r border-[var(--royal-border)]/70">
          <img
            src={AUTH_SHOWCASE_IMG}
            alt="O‘quv platformasi yorug‘ o‘quv muhiti"
            className="absolute inset-0 w-full h-full object-cover object-[50%_20%] opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#080e1c]/75 via-[#0f182d]/82 to-[#080e1c]/96"
          />

          <div className="relative z-10 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#38bdf8]">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>O‘quv platformasi</span>
            </div>
            <h3 className="font-display text-xl font-bold leading-snug">
              Bilim — kelajak sari eng ishonchli investitsiya.
            </h3>
            <p className="text-xs text-[#9eb0c9] leading-relaxed">
              Test natijalaringiz, kunlik maqsadingiz va shaxsiy tahlil ko‘rsatkichlaringiz
              barcha qurilmalarda xavfsiz saqlanadi.
            </p>
          </div>

          <div className="relative z-10 space-y-2.5 pt-6 border-t border-white/10 text-xs text-slate-200">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10b981] shrink-0" aria-hidden="true" />
              <span>Akademik Modullar · 25 ta kompleks bilet</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10b981] shrink-0" aria-hidden="true" />
              <span>DTM Trening · 12 ta fakultet yo‘nalishi</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" aria-hidden="true" />
              <span>Milliy Sertifikat · 25 ta chuqurlashtirilgan modul</span>
            </div>
          </div>
        </div>

        {/* Right Clean Authentication Form */}
        <div className="md:col-span-7 p-6 sm:p-7 space-y-5">
          <div>
            <h2
              id="auth-modal-heading"
              className="font-display text-2xl font-bold text-[var(--royal-ink)]"
            >
              {tab === "owner-setup"
                ? "Platforma egasini (@alpha) sozlash"
                : tab === "register"
                  ? "Ro‘yxatdan o‘tish"
                  : "Platformaga kirish"}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--royal-muted)] mt-1">
              {tab === "owner-setup"
                ? "Bir martalik xavfsiz jarayon: @alpha OWNER hisobi uchun parol belgilang."
                : tab === "register"
                  ? "Shaxsiy natija, taqvim va progressni saqlash uchun hisob yarating."
                  : "Hisobingiz login va parolini kiriting."}
            </p>
          </div>

          {/* iOS Segmented Mode Tabs */}
          <div
            role="tablist"
            aria-label="Ro‘yxatdan o‘tish yoki Kirish"
            className={`grid gap-1 p-1 rounded-full border border-[var(--royal-border)] bg-[var(--royal-surface-2)] ${
              needsOwnerSetup ? "grid-cols-3" : "grid-cols-2"
            }`}
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "register"}
              onClick={() => {
                setTab("register");
                setError(null);
                setConfirmPassword("");
              }}
              className={`inline-flex items-center justify-center gap-1.5 py-2 text-xs font-bold rounded-full whitespace-nowrap cursor-pointer transition-all ${
                tab === "register"
                  ? "royal-btn-primary !min-h-0"
                  : "text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ro‘yxatdan o‘tish</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={tab === "login"}
              onClick={() => {
                setTab("login");
                setError(null);
              }}
              className={`inline-flex items-center justify-center gap-1.5 py-2 text-xs font-bold rounded-full whitespace-nowrap cursor-pointer transition-all ${
                tab === "login"
                  ? "royal-btn-primary !min-h-0"
                  : "text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
              }`}
            >
              <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kirish</span>
            </button>

            {needsOwnerSetup && (
              <button
                type="button"
                role="tab"
                aria-selected={tab === "owner-setup"}
                onClick={() => {
                  setTab("owner-setup");
                  setUsername("alpha");
                  setFullName("Alpha");
                  setError(null);
                  setConfirmPassword("");
                }}
                className={`inline-flex items-center justify-center gap-1 py-2 text-xs font-bold rounded-full whitespace-nowrap cursor-pointer transition-all ${
                  tab === "owner-setup"
                    ? "royal-btn-primary !min-h-0"
                    : "text-[var(--royal-gold)] hover:text-[var(--royal-ink)]"
                }`}
              >
                <Crown className="w-3.5 h-3.5" aria-hidden="true" />
                <span>@alpha</span>
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {(tab === "register" || tab === "owner-setup") && (
              <FloatingInput
                id="modal-auth-fullname"
                label="Ism va familiya"
                leadingIcon={<User className="w-4 h-4" aria-hidden="true" />}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                clearable
                onClear={() => setFullName("")}
                helperText="Profil va sertifikat natijalarida ko‘rinadigan ism"
              />
            )}

            {tab !== "owner-setup" ? (
              <FloatingInput
                id="modal-auth-login"
                label="Login (username)"
                required
                leadingIcon={<AtSign className="w-4 h-4" aria-hidden="true" />}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, username: true }))}
                clearable
                onClear={() => setUsername("")}
                errorMessage={
                  touched.username && username.trim().length < 3
                    ? "Login kamida 3 ta belgidan iborat bo‘lishi kerak"
                    : undefined
                }
                validationState={
                  touched.username && username.trim().length >= 3 ? "success" : "neutral"
                }
              />
            ) : (
              <div className="rounded-xl border border-[var(--royal-gold-line)]/45 bg-[var(--royal-gold-line)]/10 px-3.5 py-2.5 text-xs text-[var(--royal-gold)] font-semibold flex items-center gap-2">
                <Crown className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Login: @alpha · Rol: OWNER (Bir martalik sozlash)</span>
              </div>
            )}

            <FloatingInput
              id="modal-auth-password"
              type="password"
              label={tab === "owner-setup" ? "Yangi OWNER paroli (kamida 6 belgi)" : "Parol"}
              required
              leadingIcon={<KeyRound className="w-4 h-4" aria-hidden="true" />}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, password: true }))}
              showPasswordToggle
              showPasswordStrength={tab === "register" || tab === "owner-setup"}
              errorMessage={
                touched.password &&
                password.length > 0 &&
                password.length < (tab === "owner-setup" ? 6 : 4)
                  ? `Parol kamida ${tab === "owner-setup" ? 6 : 4} ta belgidan iborat bo‘lsin`
                  : undefined
              }
            />

            {requiresConfirm && (
              <FloatingInput
                id="modal-auth-confirm-password"
                type="password"
                label="Parolni tasdiqlash"
                required
                leadingIcon={<ShieldCheck className="w-4 h-4" aria-hidden="true" />}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, confirmPassword: true }))}
                showPasswordToggle
                errorMessage={
                  touched.confirmPassword && confirmPassword.length > 0 && !passwordsMatch
                    ? "Parollar bir-biriga mos emas"
                    : undefined
                }
                validationState={
                  confirmPassword.length > 0 && passwordsMatch ? "success" : "neutral"
                }
              />
            )}

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-[var(--royal-bad)] bg-[var(--royal-bad-bg)] px-3.5 py-2.5 text-xs font-semibold text-[var(--royal-bad)]"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              data-testid="auth-submit-btn"
              className="w-full py-3.5 px-6 rounded-2xl royal-btn-primary text-sm font-bold cursor-pointer disabled:opacity-60"
            >
              {submitting
                ? "Bajarilmoqda..."
                : tab === "owner-setup"
                  ? "@alpha OWNER sifatida faollashtirish"
                  : tab === "register"
                    ? "Ro‘yxatdan o‘tish va kirish"
                    : "Hisobga kirish"}
            </button>
          </form>
        </div>
      </div>
    </Modal>
  );
}
