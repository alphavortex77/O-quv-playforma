import { BookOpen, GraduationCap, Headphones, Home, User } from "lucide-react";
import type { ProfileSubTab } from "../types/platform";
import type { AppView } from "../types/quiz";
import { isMilitarySectionView } from "../utils/sidebarState";

interface MobileIosTabBarProps {
  currentView: AppView;
  onNavigate: (view: AppView, subTab?: ProfileSubTab, anchorId?: string) => void;
}

interface TabItem {
  id: AppView;
  label: string;
  icon: typeof Home;
  matches: (view: AppView) => boolean;
}

const IOS_TABS: TabItem[] = [
  {
    id: "platform",
    label: "Asosiy",
    icon: Home,
    matches: (v) => v === "platform" || v === "dashboard" || v === "community",
  },
  {
    id: "home",
    label: "Modullar",
    icon: GraduationCap,
    matches: (v) => isMilitarySectionView(v),
  },
  {
    id: "dtm",
    label: "DTM",
    icon: BookOpen,
    matches: (v) => v === "dtm" || v === "sertifikat",
  },
  {
    id: "audiobooks",
    label: "Audio",
    icon: Headphones,
    matches: (v) => v === "audiobooks",
  },
  {
    id: "profile",
    label: "Profil",
    icon: User,
    matches: (v) => v === "profile" || v === "owner",
  },
];

export function MobileIosTabBar({ currentView, onNavigate }: MobileIosTabBarProps) {
  return (
    <nav
      data-testid="mobile-ios-tabbar"
      aria-label="Mobil tezkor navigatsiya"
      className="lg:hidden fixed bottom-2 inset-x-3 z-40 no-print"
    >
      <div className="ios-tab-dock rounded-[26px] h-[54px] px-1.5 grid grid-cols-5 items-center gap-0.5">
        {IOS_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = tab.matches(currentView);
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              aria-current={active ? "page" : undefined}
              data-testid={`ios-tab-${tab.id}`}
              className={`min-h-[44px] h-[44px] rounded-[20px] flex flex-col items-center justify-center gap-0.5 px-1 transition-all duration-150 active:scale-95 cursor-pointer ${
                active
                  ? "bg-[#007aff]/14 dark:bg-[#0a84ff]/20 text-[#007aff] dark:text-[#60a5fa]"
                  : "text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
              }`}
            >
              <Icon
                className={`w-[18px] h-[18px] transition-transform duration-150 ${
                  active ? "scale-105" : ""
                }`}
                strokeWidth={active ? 2.3 : 1.9}
                aria-hidden="true"
              />
              <span className="text-[10.5px] font-semibold leading-tight whitespace-nowrap">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
