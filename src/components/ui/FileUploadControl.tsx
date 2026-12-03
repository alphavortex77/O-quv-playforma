import { useId, useRef, useState } from "react";
import { AlertCircle, ImagePlus, Trash2, UploadCloud } from "lucide-react";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

export interface FileUploadControlProps {
  label: string;
  helperText?: string;
  previewUrl?: string;
  previewAlt?: string;
  maxSizeMb?: number;
  disabled?: boolean;
  uploading?: boolean;
  onSelectFile: (file: File) => void | Promise<void>;
  onRemove?: () => void;
  className?: string;
}

export function FileUploadControl({
  label,
  helperText = "JPEG, PNG, WebP yoki GIF · Maksimal hajm 3 MB",
  previewUrl,
  previewAlt = "Tanlangan rasm ko‘rinishi",
  maxSizeMb = 3,
  disabled = false,
  uploading = false,
  onSelectFile,
  onRemove,
  className = "",
}: FileUploadControlProps) {
  const inputId = useId();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string>("");
  const [selectedMeta, setSelectedMeta] = useState<{ name: string; sizeText: string } | null>(
    null
  );

  const maxBytes = maxSizeMb * 1024 * 1024;

  const processFile = async (file: File | undefined | null) => {
    if (!file) return;
    setError("");
    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      setError("Faqat JPEG, PNG, WebP yoki GIF rasmlari qo‘llab-quvvatlanadi.");
      return;
    }
    if (file.size > maxBytes) {
      setError(`Rasm hajmi ${maxSizeMb} MB dan oshmasligi kerak.`);
      return;
    }
    const kb = Math.round(file.size / 1024);
    const sizeText = kb >= 1024 ? `${(file.size / (1024 * 1024)).toFixed(2)} MB` : `${kb} KB`;
    setSelectedMeta({ name: file.name, sizeText });
    await onSelectFile(file);
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={inputId} className="text-xs font-semibold text-[var(--royal-ink)]">
          {label}
        </label>
        {selectedMeta && (
          <span className="text-[11px] font-mono-num text-[var(--royal-muted)] truncate max-w-[200px]">
            {selectedMeta.name} ({selectedMeta.sizeText})
          </span>
        )}
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled && !uploading) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (disabled || uploading) return;
          void processFile(e.dataTransfer.files?.[0]);
        }}
        className={`relative rounded-2xl border-2 border-dashed transition-all p-3.5 ${
          error
            ? "border-[var(--royal-bad)] bg-[var(--royal-bad-bg)]/20"
            : dragging
              ? "border-[var(--btn-grad-from)] bg-[var(--btn-grad-from)]/10 scale-[1.005]"
              : "border-[var(--royal-border)] bg-[var(--royal-surface-2)]/70 hover:border-[var(--btn-grad-from)]/60"
        }`}
      >
        <input
          ref={fileInputRef}
          id={inputId}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          disabled={disabled || uploading}
          onChange={(e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            void processFile(f);
          }}
          className="sr-only"
        />

        <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
          {previewUrl ? (
            <div className="w-16 h-16 rounded-xl overflow-hidden border border-[var(--royal-border)] bg-[var(--royal-surface)] shrink-0">
              <img
                src={previewUrl}
                alt={previewAlt}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-14 h-14 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface)] flex items-center justify-center shrink-0 text-[var(--royal-neon-accent)]">
              <ImagePlus className="w-6 h-6" aria-hidden="true" />
            </div>
          )}

          <div className="min-w-0 flex-1 space-y-1">
            <div className="text-xs font-semibold text-[var(--royal-ink)]">
              {uploading
                ? "Rasm yuklanmoqda..."
                : "Rasmni shu yerga tashlang yoki fayldan tanlang"}
            </div>
            <div className="text-[11px] text-[var(--royal-muted)]">{helperText}</div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={disabled || uploading}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl royal-btn-tactile !min-h-[36px] text-xs font-semibold text-[var(--royal-ink)] cursor-pointer disabled:opacity-50"
            >
              <UploadCloud className="w-3.5 h-3.5 text-[var(--royal-neon-accent)]" aria-hidden="true" />
              <span>{previewUrl ? "Almashtirish" : "Tanlash"}</span>
            </button>

            {previewUrl && onRemove && (
              <button
                type="button"
                disabled={disabled || uploading}
                onClick={() => {
                  setSelectedMeta(null);
                  setError("");
                  onRemove();
                }}
                aria-label="Rasmni olib tashlash"
                className="p-2 rounded-xl royal-btn-ghost text-[var(--royal-bad)] hover:bg-[var(--royal-bad-bg)]/60 cursor-pointer disabled:opacity-50"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {error && (
        <p role="alert" className="flex items-center gap-1.5 text-[11.5px] font-medium text-[var(--royal-bad)] px-1">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
