import { useEffect, useState } from "react";
import { Check, Download, Loader2, RefreshCw, WifiOff } from "lucide-react";
import { useOnlineStatus } from "../hooks/usePWAInstall";
import {
  getPendingOfflineCount,
  OFFLINE_SYNC_EVENT,
  type OfflineSyncState,
} from "../utils/offlineSync";

interface PWAInstallButtonProps {
  variant?: "primary" | "tactile";
  compact?: boolean;
  label?: string;
  className?: string;
}

export function PWAInstallButton({
  variant = "tactile",
  compact = false,
  label = "Dasturni yuklab olish",
  className = "",
}: PWAInstallButtonProps) {
  const [downloading, setDownloading] = useState(false);
  const [done, setDone] = useState(false);

  const handleDownloadStandaloneHtml = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      const response = await fetch(`/oquv-platforma.html?v=${Date.now()}`, {
        cache: "no-store",
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const htmlContent = await response.text();
      const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
      const blobUrl = URL.createObjectURL(blob);

      const anchor = document.createElement("a");
      anchor.href = blobUrl;
      anchor.download = "oquv-platforma.html";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();

      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
      setDone(true);
      window.setTimeout(() => setDone(false), 3000);
    } catch {
      const snapshot = `<!doctype html>\n${document.documentElement.outerHTML}`;
      const blob = new Blob([snapshot], { type: "text/html;charset=utf-8" });
      const blobUrl = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = blobUrl;
      anchor.download = "oquv-platforma.html";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
      setDone(true);
      window.setTimeout(() => setDone(false), 3000);
    } finally {
      setDownloading(false);
    }
  };

  const buttonClass =
    variant === "primary"
      ? `group inline-flex items-center justify-center gap-2 ${
          compact ? "px-4 py-2 text-xs" : "px-5 py-3 text-sm"
        } rounded-2xl royal-btn-primary font-bold whitespace-nowrap shrink-0 cursor-pointer ${className}`
      : `group inline-flex items-center justify-center gap-2 ${
          compact ? "px-4 py-2 text-xs" : "px-5 py-3 text-sm"
        } rounded-2xl royal-btn-tactile border-[var(--royal-gold-line)]/70 font-bold text-[var(--royal-ink)] whitespace-nowrap shrink-0 cursor-pointer ${className}`;

  const displayLabel = downloading
    ? "HTML tayyorlanmoqda..."
    : done
      ? "HTML yuklandi"
      : label;

  return (
    <button
      type="button"
      onClick={handleDownloadStandaloneHtml}
      disabled={downloading}
      title="Butun dasturni bitta avtonom HTML fayl (oquv-platforma.html) ko‘rinishida yuklab olish"
      className={buttonClass}
    >
      {downloading ? (
        <Loader2 className="w-4 h-4 animate-spin text-[var(--royal-gold)]" aria-hidden="true" />
      ) : done ? (
        <Check className="w-4 h-4 text-[var(--royal-ok)]" aria-hidden="true" />
      ) : (
        <Download
          className={`w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5 ${
            variant === "primary" ? "" : "text-[var(--royal-gold)]"
          }`}
          aria-hidden="true"
        />
      )}
      <span>{displayLabel}</span>
    </button>
  );
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  const [pendingCount, setPendingCount] = useState<number>(() => getPendingOfflineCount());
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    const syncListener = (ev: Event) => {
      const detail = (ev as CustomEvent<Partial<OfflineSyncState>>).detail;
      if (typeof detail?.pendingCount === "number") {
        setPendingCount(detail.pendingCount);
      } else {
        setPendingCount(getPendingOfflineCount());
      }
      if (typeof detail?.syncing === "boolean") {
        setSyncing(detail.syncing);
      }
    };
    window.addEventListener(OFFLINE_SYNC_EVENT, syncListener);
    return () => window.removeEventListener(OFFLINE_SYNC_EVENT, syncListener);
  }, []);

  if (isOnline && pendingCount === 0 && !syncing) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-2xl border border-[var(--royal-gold-line)] bg-[var(--royal-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--royal-gold)] shadow-lg backdrop-blur-md no-print"
    >
      {!isOnline ? (
        <>
          <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>
            {pendingCount > 0
              ? `Oflayn rejim — ${pendingCount} ta natija navbatda`
              : "Oflayn rejim — keshdagi savollar faol"}
          </span>
        </>
      ) : (
        <>
          <RefreshCw
            className={`w-3.5 h-3.5 shrink-0 ${syncing ? "animate-spin" : ""}`}
            aria-hidden="true"
          />
          <span>
            {syncing
              ? `Sinxronlanmoqda (${pendingCount})...`
              : `${pendingCount} ta oflayn natija yuborilmoqda`}
          </span>
        </>
      )}
    </div>
  );
}
