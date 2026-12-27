import { BookOpen, Compass, Home, Newspaper, PhoneCall, Wrench } from 'lucide-react';

export type ActiveTab = 'home' | 'cpa' | 'services' | 'toolkit' | 'helplines' | 'blog';

interface NavbarProps {
  activeTab: ActiveTab;
  onNavigate: (tab: ActiveTab) => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string; mobileLabel: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', mobileLabel: 'Home', icon: Home },
  { id: 'cpa', label: 'CPA 2019', mobileLabel: 'CPA 2019', icon: BookOpen },
  { id: 'services', label: 'Services', mobileLabel: 'Services', icon: Compass },
  { id: 'toolkit', label: 'Toolkit', mobileLabel: 'Toolkit', icon: Wrench },
  { id: 'helplines', label: 'Helplines', mobileLabel: 'Help', icon: PhoneCall },
  { id: 'blog', label: 'Blog', mobileLabel: 'Blog', icon: Newspaper },
];

export default function Navbar({ activeTab, onNavigate }: NavbarProps) {
  return (
    <>
      {/* Top Bar — Strict 3-Zone Contract; static on mobile to respect 15% sticky cap, sticky on desktop */}
      <header className="md:sticky md:top-0 z-40 bg-[#FAFAF8]/95 backdrop-blur-md border-b border-zinc-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#111318] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] rounded-md cursor-pointer"
          >
            Jago Grahak Jago
          </button>

          {/* Zone 2: 6 concise single-line nav links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] rounded-md ${
                    isActive
                      ? 'text-[#EA580C]'
                      : 'text-zinc-600 hover:text-[#111318]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#EA580C] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('helplines')}
              className="px-4 py-2 min-h-[40px] bg-[#EA580C] hover:bg-[#C2410C] active:scale-[0.98] text-white text-sm font-semibold rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#EA580C]"
            >
              File Grievance
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Thumb-Zone Navigation Bar (<= 8.5% height on mobile viewports) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-zinc-200 pb-safe"
      >
        <div className="grid grid-cols-6 h-15 items-center max-w-lg mx-auto px-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center min-h-[44px] min-w-[44px] gap-0.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#EA580C] rounded-lg ${
                  isActive ? 'text-[#EA580C]' : 'text-zinc-500 hover:text-[#111318]'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.4 : 1.9} />
                <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
