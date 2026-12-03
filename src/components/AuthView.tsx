import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  Cpu,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import type { NeonAccent, SingleUserAccount, ThemeMode } from "../types/quiz";
import { OfflineIndicator } from "./PWAInstallButton";
import { ThemeCustomizer } from "./ThemeCustomizer";

const HERO_IMG = "/src/assets/images/airly_card_modullar_1795687251536.jpg";
const WEAPONS_IMG = "/src/assets/images/airly_card_dtm_1795687252042.jpg";
const OPTICS_IMG = "/src/assets/images/airly_card_sertifikat_1795687252143.jpg";

interface AuthViewProps {
  existingAccount: SingleUserAccount | null;
  theme: ThemeMode;
  accent: NeonAccent;
  onToggleTheme: () => void;
  onChangeAccent: (accent: NeonAccent) => void;
  onRegister: (input: {
    login: string;
    password: string;
    fullName?: string;
  }) => { ok: boolean; error?: string };
  onLogin: (input: {
    login: string;
    password: string;
  }) => { ok: boolean; error?: string };
}

const ACADEMY_PRAISES = [
  {
    icon: Award,
    title: "O‘quv platformasi: Akademik Modullar va DTM Trening",
    body: "Akademik Modullar bo‘limida huquq, me’yoriy hujjatlar va asosiy fan testlari; DTM Trening markazida esa 12 ta OTM fakulteti testlari jamlangan.",
  },
  {
    icon: Cpu,
    title: "700 ta asosiy savol + 1800 ta texnik modul savoli",
    body: "Har bir savol mantiqiy asos, rasmiy me’yoriy qo‘llanma va 4 variantli chalg‘ituvchi tahlil bilan birga taqdim etiladi.",
  },
  {
    icon: ShieldCheck,
    title: "DTM Blok Testlar, Milliy Sertifikat va 25 ta Bilet",
    body: "Matematika, Fizika, Ona tili, Tarix, Kimyo, Biologiya hamda xorijiy tillar bo‘yicha tizimli imtihon standartlari va real vaqt tahlili.",
  },
];

export function AuthView({
  existingAccount,
  theme,
  accent,
  onToggleTheme,
  onChangeAccent,
  onRegister,
  onLogin,
}: AuthViewProps) {
  const [tab, setTab] = useState<"login" | "register">(
    existingAccount ? "login" : "register"
  );
  const [fullName, setFullName] = useState("");
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [heroImgOk, setHeroImgOk] = useState(true);
  const [weaponsImgOk, setWeaponsImgOk] = useState(true);
  const [opticsImgOk, setOpticsImgOk] = useState(true);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (tab === "register") {
      if (password !== confirmPassword) {
        setError("Kiritilgan parollar bir-biriga mos kelmadi.");
        return;
      }
      const res = onRegister({ login, password, fullName });
      if (!res.ok) setError(res.error ?? "Ro‘yxatdan o‘tishda xatolik yuz berdi.");
    } else {
      const res = onLogin({ login, password });
      if (!res.ok) setError(res.error ?? "Kirishda xatolik yuz berdi.");
    }
  };

  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      {/* Unified O‘quv Platforma Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-[var(--royal-surface)]/82 backdrop-blur-xl border-b border-[var(--royal-border)]">
        <div className="gold-rule" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 min-h-16 py-2.5 flex items-center justify-between gap-4 sm:gap-8">
          <div className="flex flex-col items-start whitespace-nowrap shrink-0">
            <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[var(--royal-ink)] leading-tight">
              O‘quv platformasi
            </span>
            <span className="block text-[10px] font-medium tracking-[0.06em] text-[var(--royal-muted)] leading-none mt-0.5">
              created by xurramov
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-3 text-xs font-medium text-[var(--royal-muted)] whitespace-nowrap shrink-0">
            <span>Akademik Modullar</span>
            <span aria-hidden="true">·</span>
            <span>DTM Trening</span>
            <span aria-hidden="true">·</span>
            <span>Milliy Sertifikat</span>
          </div>

          <div className="shrink-0">
            <ThemeCustomizer
              theme={theme}
              accent={accent}
              onToggleTheme={onToggleTheme}
              onChangeAccent={onChangeAccent}
            />
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Platform Showcase, Praise Highlights & Visuals */}
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Cosmic Observatory Hero Showcase */}
            <div className="mac-window rounded-2xl overflow-hidden">
              <div className="px-4 py-2.5 border-b border-[var(--royal-border)] bg-[var(--royal-surface-2)]/85 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--royal-gold)]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[var(--royal-neon-accent)]" aria-hidden="true" />
                  <span>O‘quv platformasi · Raqamli Ta’lim</span>
                </div>
                <span className="text-[11px] font-mono-num text-[var(--royal-muted)]">
                  oquv-platformasi.uz
                </span>
              </div>

              <div className="relative aspect-[16/9] bg-[var(--royal-surface-2)] overflow-hidden">
                {heroImgOk ? (
                  <img
                    src={HERO_IMG}
                    alt="O‘quv platformasi ishchi stoli va tahliliy dars muhiti"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgOk(false)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#121826] to-[#080a0f]">
                    <ShieldCheck className="w-16 h-16 text-[var(--royal-gold)] opacity-40" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 text-white">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f2cb77]">
                    Ko‘p Tarmoqli Raqamli Ta’lim Tizimi
                  </p>
                  <h1 className="font-display text-2xl sm:text-[38px] font-extrabold tracking-[-0.025em] leading-[1.12] mt-1.5 [text-wrap:balance]">
                    O‘quv platformasi — Akademik Modullar va Fanlar Markazi
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-200 mt-2.5 max-w-[60ch] leading-[1.6]">
                    DTM Trening, interaktiv fizika simulyatorlari, Milliy Sertifikat
                    bo‘limlari hamda to‘liq Akademik tayyorgarlik tizimi bir platformada.
                  </p>
                </div>
              </div>
            </div>

            {/* Platform Strengths / Praise Cards */}
            <div className="grid grid-cols-1 gap-3.5">
              {ACADEMY_PRAISES.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: 0.08 * (idx + 1),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="royal-card-interactive rounded-xl p-4 sm:p-5 flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl border border-[var(--royal-gold-line)]/50 bg-[var(--royal-surface-2)] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[var(--royal-gold)]" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="font-display text-base sm:text-lg font-bold text-[var(--royal-ink)]">
                        {item.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[var(--royal-muted)] mt-1 leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Secondary Visual Gallery (Weapons & Optics) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="royal-card rounded-xl overflow-hidden">
                <div className="relative aspect-[16/10] bg-[var(--royal-surface-2)]">
                  {weaponsImgOk ? (
                    <img
                      src={WEAPONS_IMG}
                      alt="Fan va texnologiya modullari hamda laboratoriya tahlili"
                      referrerPolicy="no-referrer"
                      onError={() => setWeaponsImgOk(false)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#121826]">
                      <Cpu className="w-10 h-10 text-[var(--royal-gold)] opacity-40" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#f2cb77]">
                      Fan va Texnologiya
                    </div>
                    <div className="text-sm font-bold mt-0.5">
                      15 ta modul · 1800 ta texnik qo‘llanma savoli
                    </div>
                  </div>
                </div>
              </div>

              <div className="royal-card rounded-xl overflow-hidden">
                <div className="relative aspect-[16/10] bg-[var(--royal-surface-2)]">
                  {opticsImgOk ? (
                    <img
                      src={OPTICS_IMG}
                      alt="Akademik tahlil, mantiqiy modellar va natijalar nazorati"
                      referrerPolicy="no-referrer"
                      onError={() => setOpticsImgOk(false)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#121826]">
                      <BookOpen className="w-10 h-10 text-[var(--royal-gold)] opacity-40" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#f2cb77]">
                      Tizimli tahlil
                    </div>
                    <div className="text-sm font-bold mt-0.5">
                      Modellar, tahlil va xatolar nazorati
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Right Column: Simple 1-Account Auth Window */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-24"
          >
            <div className="mac-window rounded-2xl overflow-hidden">
              <div className="px-5 py-3 border-b border-[var(--royal-border)] bg-[var(--royal-surface-2)]/85 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Shaxsiy kirish tizimi</span>
                </div>
                <span className="text-[11px] font-mono-num text-[var(--royal-muted)]">
                  1 foydalanuvchi limiti
                </span>
              </div>

              <div className="p-6 sm:p-7 space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)]">
                    {tab === "login" ? "Platformaga kirish" : "Ro‘yxatdan o‘tish"}
                  </h2>
                  <p className="text-xs sm:text-sm text-[var(--royal-muted)] mt-1">
                    {tab === "login"
                      ? "Ro‘yxatdan o‘tgan login va parolingizni kiriting."
                      : "Sodda login va parol yarating. Ushbu dasturda faqat 1 kishi ro‘yxatdan o‘ta oladi."}
                  </p>
                </div>

                {/* Segmented Switcher */}
                <div
                  role="tablist"
                  aria-label="Kirish yoki ro‘yxatdan o‘tish"
                  className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === "login"}
                    onClick={() => {
                      setTab("login");
                      setError(null);
                    }}
                    className={`inline-flex items-center justify-center gap-1.5 py-2.5 text-xs sm:text-sm font-bold rounded-xl whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                      tab === "login"
                        ? "royal-btn-primary"
                        : "royal-btn-ghost text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
                    }`}
                  >
                    <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Kirish</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === "register"}
                    onClick={() => {
                      setTab("register");
                      setError(null);
                    }}
                    className={`inline-flex items-center justify-center gap-1.5 py-2.5 text-xs sm:text-sm font-bold rounded-xl whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                      tab === "register"
                        ? "royal-btn-primary"
                        : "royal-btn-ghost text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
                    }`}
                  >
                    <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Ro‘yxatdan o‘tish</span>
                  </button>
                </div>

                {/* If 1 person already registered & user clicks Register tab */}
                {tab === "register" && existingAccount ? (
                  <div className="rounded-xl border border-[var(--royal-gold-line)]/60 bg-[var(--royal-surface-2)] p-5 space-y-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-[var(--royal-gold)]">
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>1 nafar foydalanuvchi allaqachon ro‘yxatdan o‘tgan</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--royal-muted)] leading-relaxed">
                      Dastur qoidasiga ko‘ra bitta qurilmada faqat 1 ta login bilan bitta
                      foydalanuvchi ro‘yxatdan o‘tishi mumkin. Faol hisob:{" "}
                      <strong className="font-mono-num text-[var(--royal-ink)]">
                        {existingAccount.login}
                      </strong>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setTab("login");
                        setLogin(existingAccount.login);
                        setError(null);
                      }}
                      className="w-full py-3.5 px-5 rounded-2xl royal-btn-primary text-sm font-bold cursor-pointer"
                    >
                      «{existingAccount.login}» orqali kirish →
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {existingAccount && tab === "login" && (
                      <div className="rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] px-3.5 py-2.5 text-xs text-[var(--royal-muted)] flex items-center justify-between gap-2">
                        <span>
                          Hisob:{" "}
                          <strong className="font-mono-num text-[var(--royal-ink)]">
                            {existingAccount.login}
                          </strong>
                        </span>
                        <button
                          type="button"
                          onClick={() => setLogin(existingAccount.login)}
                          className="px-3 py-1 rounded-xl royal-btn-outline text-xs font-bold text-[var(--royal-gold)] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          To‘ldirish
                        </button>
                      </div>
                    )}

                    {tab === "register" && (
                      <div className="space-y-1.5">
                        <label
                          htmlFor="auth-fullname"
                          className="block text-xs font-semibold text-[var(--royal-ink)]"
                        >
                          Ism va familiya (ixtiyoriy)
                        </label>
                        <input
                          id="auth-fullname"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Masalan: Sardor Karimov"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] text-sm text-[var(--royal-ink)] placeholder:text-[var(--royal-muted)] focus:outline-none focus:border-[var(--royal-gold-line)]"
                        />
                      </div>
                    )}

                    <div className="space-y-1.5">
                      <label
                        htmlFor="auth-login"
                        className="block text-xs font-semibold text-[var(--royal-ink)]"
                      >
                        Login
                      </label>
                      <input
                        id="auth-login"
                        type="text"
                        required
                        autoComplete="username"
                        value={login}
                        onChange={(e) => setLogin(e.target.value)}
                        placeholder="Sodda login (kamida 3 ta belgi)"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] text-sm text-[var(--royal-ink)] placeholder:text-[var(--royal-muted)] focus:outline-none focus:border-[var(--royal-gold-line)]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="auth-password"
                        className="block text-xs font-semibold text-[var(--royal-ink)]"
                      >
                        Parol
                      </label>
                      <div className="relative">
                        <input
                          id="auth-password"
                          type={showPassword ? "text" : "password"}
                          required
                          autoComplete={
                            tab === "register" ? "new-password" : "current-password"
                          }
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Sodda parol (kamida 4 ta belgi)"
                          className="w-full pl-3.5 pr-11 py-2.5 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] text-sm text-[var(--royal-ink)] placeholder:text-[var(--royal-muted)] focus:outline-none focus:border-[var(--royal-gold-line)]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((s) => !s)}
                          aria-label={showPassword ? "Parolni yashirish" : "Parolni ko‘rish"}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[var(--royal-muted)] hover:text-[var(--royal-ink)] cursor-pointer"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <Eye className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>

                    {tab === "register" && (
                      <div className="space-y-1.5">
                        <label
                          htmlFor="auth-confirm-password"
                          className="block text-xs font-semibold text-[var(--royal-ink)]"
                        >
                          Parolni tasdiqlash
                        </label>
                        <input
                          id="auth-confirm-password"
                          type={showPassword ? "text" : "password"}
                          required
                          autoComplete="new-password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Parolni qayta kiriting"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] text-sm text-[var(--royal-ink)] placeholder:text-[var(--royal-muted)] focus:outline-none focus:border-[var(--royal-gold-line)]"
                        />
                      </div>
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
                      className="w-full py-3.5 px-6 rounded-2xl royal-btn-primary text-sm font-bold cursor-pointer"
                    >
                      {tab === "register"
                        ? "Ro‘yxatdan o‘tish va kirish"
                        : "Dasturga kirish"}
                    </button>

                    <p className="text-[11px] text-[var(--royal-muted)] leading-relaxed text-center pt-1">
                      Murakkab belgilar talab qilinmaydi · Faqat 1 nafar foydalanuvchi uchun
                      shaxsiy statistika saqlanadi.
                    </p>
                  </form>
                )}

              </div>
            </div>
          </motion.section>
        </div>
      </main>
      <OfflineIndicator />
    </div>
  );
}
