import { useMemo, useState, type FormEvent } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Edit3,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { usePlatformConfig } from "../../contexts/PlatformConfigContext";
import type { ScheduledClassInput, ScheduledClassItem } from "../../types/platform";
import type { AppView } from "../../types/quiz";
import {
  CLASS_TARGET_VIEWS,
  CLASS_TARGET_VIEW_LABELS,
  formatUzbekDateLabel,
  getTashkentTodayKey,
  validateScheduledClassInput,
} from "../../utils/upcomingClasses";
import { FloatingInput } from "../ui/FloatingInput";
import { FloatingSelect, type SelectOption } from "../ui/FloatingSelect";
import { FloatingTextarea } from "../ui/FloatingTextarea";
import { SwitchControl } from "../ui/SwitchControl";

const TARGET_VIEW_OPTIONS: readonly SelectOption[] = CLASS_TARGET_VIEWS.map((viewId) => ({
  value: viewId,
  label: CLASS_TARGET_VIEW_LABELS[viewId],
}));

export function OwnerClassesSchedulePanel() {
  const {
    scheduledClasses,
    createScheduledClass,
    updateScheduledClass,
    deleteScheduledClass,
  } = usePlatformConfig();

  const defaultDateKey = useMemo(() => getTashkentTodayKey(), []);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dateKey, setDateKey] = useState(defaultDateKey);
  const [startTime, setStartTime] = useState("15:00");
  const [durationMinutes, setDurationMinutes] = useState("60");
  const [targetView, setTargetView] = useState<AppView>("home");
  const [description, setDescription] = useState("");
  const [published, setPublished] = useState(true);

  const [submittedOnce, setSubmittedOnce] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const validation = useMemo(() => {
    if (!submittedOnce) return null;
    return validateScheduledClassInput({
      title,
      subject,
      dateKey,
      startTime,
      durationMinutes: Number(durationMinutes),
      targetView,
      description,
      published,
    });
  }, [
    submittedOnce,
    title,
    subject,
    dateKey,
    startTime,
    durationMinutes,
    targetView,
    description,
    published,
  ]);

  const fieldError = (field: keyof ScheduledClassInput) =>
    validation && !validation.ok && validation.field === field ? validation.error : undefined;

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setSubject("");
    setDateKey(defaultDateKey);
    setStartTime("15:00");
    setDurationMinutes("60");
    setTargetView("home");
    setDescription("");
    setPublished(true);
    setSubmittedOnce(false);
  };

  const handleEdit = (item: ScheduledClassItem) => {
    setEditingId(item.id);
    setTitle(item.title);
    setSubject(item.subject);
    setDateKey(item.dateKey);
    setStartTime(item.startTime);
    setDurationMinutes(String(item.durationMinutes));
    setTargetView(item.targetView);
    setDescription(item.description ?? "");
    setPublished(item.published);
    setSubmittedOnce(false);
    setFeedback(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmittedOnce(true);
    setFeedback(null);

    const check = validateScheduledClassInput({
      title,
      subject,
      dateKey,
      startTime,
      durationMinutes: Number(durationMinutes),
      targetView,
      description,
      published,
    });
    if (!check.ok) {
      setFeedback({ type: "err", text: check.error });
      return;
    }

    setSaving(true);
    const res = editingId
      ? await updateScheduledClass(editingId, check.value)
      : await createScheduledClass(check.value);
    setSaving(false);

    if (!res.ok) {
      setFeedback({ type: "err", text: res.error ?? "Saqlashda xatolik yuz berdi." });
      return;
    }

    setFeedback({
      type: "ok",
      text: editingId ? "Dars jadvali muvaffaqiyatli yangilandi." : "Yangi dars taqvimga qo‘shildi.",
    });
    resetForm();
  };

  const handleTogglePublished = async (item: ScheduledClassItem) => {
    const res = await updateScheduledClass(item.id, { published: !item.published });
    if (res.ok) {
      setFeedback({
        type: "ok",
        text: item.published
          ? "Dars vaqtincha yashirildi (qoralama)."
          : "Dars barcha talabalarga nashr qilindi.",
      });
    } else if (res.error) {
      setFeedback({ type: "err", text: res.error });
    }
  };

  const handleDelete = async (item: ScheduledClassItem) => {
    const res = await deleteScheduledClass(item.id);
    if (res.ok) {
      if (editingId === item.id) resetForm();
      setFeedback({ type: "ok", text: "Dars jadvaldan o‘chirildi." });
    } else if (res.error) {
      setFeedback({ type: "err", text: res.error });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-[var(--royal-ink)]">
            Yaqinlashayotgan darslar taqvimi
          </h2>
          <p className="text-xs sm:text-sm text-[var(--royal-muted)] mt-1">
            Talabalarning o‘ng yon kalendarida ko‘rinadigan real dars va mashg‘ulotlarni yarating, tahrirlang yoki yashiring.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--royal-surface-2)] border border-[var(--royal-border)] text-xs font-mono-num font-semibold text-[var(--royal-gold)] shrink-0">
          <CalendarDays className="w-4 h-4" aria-hidden="true" />
          <span>{scheduledClasses.length} ta dars</span>
        </span>
      </div>

      {feedback && (
        <div
          role={feedback.type === "err" ? "alert" : "status"}
          className={`flex items-center gap-2 px-4 py-3 rounded-2xl border text-xs font-semibold ${
            feedback.type === "ok"
              ? "border-[var(--royal-ok)]/50 bg-[var(--royal-ok-bg)] text-[var(--royal-ok)]"
              : "border-[var(--royal-bad)]/50 bg-[var(--royal-bad-bg)] text-[var(--royal-bad)]"
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Create / Edit Class Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/70 p-4 sm:p-5 space-y-4"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="text-sm font-bold text-[var(--royal-ink)]">
            {editingId ? "Tanlangan darsni tahrirlash" : "Yangi dars qo‘shish"}
          </div>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl royal-btn-ghost text-xs font-semibold text-[var(--royal-muted)] hover:text-[var(--royal-ink)] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Bekor qilish</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <FloatingInput
            label="Dars nomi"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            errorMessage={fieldError("title")}
            clearable
            onClear={() => setTitle("")}
          />

          <FloatingInput
            label="Fan yoki yo‘nalish"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            errorMessage={fieldError("subject")}
            clearable
            onClear={() => setSubject("")}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <FloatingInput
            label="Sana (Toshkent)"
            type="date"
            required
            value={dateKey}
            onChange={(e) => setDateKey(e.target.value)}
            errorMessage={fieldError("dateKey")}
          />

          <FloatingInput
            label="Boshlanish vaqti"
            type="time"
            required
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            errorMessage={fieldError("startTime")}
          />

          <FloatingInput
            label="Davomiyligi (daq)"
            type="number"
            min={10}
            max={360}
            required
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(e.target.value)}
            errorMessage={fieldError("durationMinutes")}
          />

          <FloatingSelect
            label="Bog‘langan bo‘lim"
            required
            value={targetView}
            options={TARGET_VIEW_OPTIONS}
            onChange={(val) => setTargetView(val as AppView)}
          />
        </div>

        <FloatingTextarea
          label="Qisqa izoh (ixtiyoriy)"
          rows={2}
          maxLength={400}
          showCharCount
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <SwitchControl
            label="Darhol talabalarga ko‘rsatish"
            description="O‘chirilgan bo‘lsa, faqat administratorlarga qoralama sifatida ko‘rinadi."
            checked={published}
            onChange={setPublished}
            className="flex-1"
          />

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl royal-btn-primary text-xs sm:text-sm font-bold cursor-pointer disabled:opacity-55 shrink-0"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>
              {saving
                ? "Saqlanmoqda..."
                : editingId
                  ? "O‘zgarishlarni saqlash"
                  : "Darsni qo‘shish"}
            </span>
          </button>
        </div>
      </form>

      {/* Scheduled Classes List */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-[var(--royal-ink)]">
          Rejalashtirilgan darslar ro‘yxati
        </h3>

        {scheduledClasses.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--royal-border)] bg-[var(--royal-surface-2)]/50 p-6 text-center text-xs sm:text-sm text-[var(--royal-muted)]">
            Hozircha rejalashtirilgan darslar yo'q. Yuqoridagi forma orqali birinchi darsni qo‘shing.
          </div>
        ) : (
          <div className="space-y-2.5">
            {scheduledClasses.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono-num font-bold text-[var(--royal-gold)]">
                      {formatUzbekDateLabel(item.dateKey)} · {item.startTime}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono-num text-[var(--royal-muted)]">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {item.durationMinutes} daq
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-lg text-[10.5px] font-bold ${
                        item.published
                          ? "bg-[var(--royal-ok-bg)] text-[var(--royal-ok)]"
                          : "bg-[var(--royal-warn-bg)] text-[var(--royal-warn)]"
                      }`}
                    >
                      {item.published ? "Nashr qilingan" : "Qoralama"}
                    </span>
                  </div>

                  <div className="text-sm font-bold text-[var(--royal-ink)] truncate">
                    {item.title}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--royal-muted)]">
                    <span className="text-[var(--royal-neon-accent)] font-semibold">
                      {item.subject}
                    </span>
                    <span>·</span>
                    <span>{CLASS_TARGET_VIEW_LABELS[item.targetView] ?? item.targetView}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => void handleTogglePublished(item)}
                    title={item.published ? "Yashirish" : "Nashr qilish"}
                    className="p-2 rounded-xl royal-btn-tactile !min-h-0 text-[var(--royal-ink)] cursor-pointer"
                  >
                    {item.published ? (
                      <EyeOff className="w-4 h-4 text-[var(--royal-warn)]" />
                    ) : (
                      <Eye className="w-4 h-4 text-[var(--royal-ok)]" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEdit(item)}
                    title="Tahrirlash"
                    className="p-2 rounded-xl royal-btn-tactile !min-h-0 text-[var(--royal-neon-accent)] cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(item)}
                    title="O‘chirish"
                    className="p-2 rounded-xl royal-btn-ghost text-[var(--royal-bad)] hover:bg-[var(--royal-bad-bg)]/60 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
