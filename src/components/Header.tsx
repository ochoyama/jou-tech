import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export type AuthMode = 'login' | 'signup';
export type PageView = 'home' | 'about' | 'contact';

interface HeaderProps {
  activeView: PageView;
  userEmail: string | null;
  onNavigateView: (view: PageView, sectionId?: string) => void;
  onOpenAuth: (mode: AuthMode) => void;
  onSignOut: () => void;
}

const NAV_ITEMS: { label: string; view: PageView; sectionId?: string }[] = [
  { label: 'Home', view: 'home', sectionId: 'home' },
  { label: 'About', view: 'about' },
  { label: 'Services', view: 'home', sectionId: 'services' },
  { label: 'Testimonials', view: 'home', sectionId: 'testimonials' },
  { label: 'Contact', view: 'contact' },
];

export function Header({
  activeView,
  userEmail,
  onNavigateView,
  onOpenAuth,
  onSignOut,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (view: PageView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigateView(view, sectionId);
  };

  const handleAuthAction = (mode: AuthMode) => {
    setMobileOpen(false);
    onOpenAuth(mode);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-black/80 backdrop-blur-xl border-b border-emerald-500/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between gap-8">
        {/* Brand Logo (Top Left) with Spinning Universe Globe */}
        <button
          type="button"
          onClick={() => handleNavClick('home', 'home')}
          aria-label="JOU Technologies International Ltd. Home"
          className="inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 rounded-lg"
        >
          <BrandLogo />
        </button>

        {/* Navigation Links (Center) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-emerald-100/80"
        >
          {NAV_ITEMS.map((item) => {
            const isCurrent =
              (item.view === 'about' && activeView === 'about') ||
              (item.view === 'contact' && activeView === 'contact') ||
              (item.label === 'Home' && activeView === 'home');

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.view, item.sectionId)}
                className={`underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 rounded-sm ${
                  isCurrent
                    ? 'text-emerald-300'
                    : 'text-emerald-100/80 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons (Right): Login & Sign Up */}
        <div className="flex items-center gap-3 shrink-0">
          {userEmail ? (
            <div className="hidden sm:flex items-center gap-4">
              <span className="text-xs font-medium text-emerald-200 max-w-[180px] truncate">
                {userEmail}
              </span>
              <button
                type="button"
                onClick={onSignOut}
                className="px-4 py-2 text-sm font-medium text-white bg-[#022C22]/80 hover:bg-[#022C22] border border-emerald-500/35 rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleAuthAction('login')}
                className="px-4 py-2 text-sm font-medium text-emerald-100 hover:text-white border border-transparent hover:border-emerald-500/30 rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => handleAuthAction('signup')}
                className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#022C22] to-emerald-800 hover:from-emerald-900 hover:to-emerald-700 border border-emerald-500/45 shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_24px_rgba(16,185,129,0.35)] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                Sign Up
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-emerald-100 hover:text-white hover:bg-[#022C22]/60 rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-emerald-500/20 bg-black/95 backdrop-blur-xl px-6 py-4 space-y-3">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.view, item.sectionId)}
                className="py-2.5 text-left text-sm font-medium text-emerald-100/80 hover:text-white whitespace-nowrap cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="pt-3 border-t border-emerald-500/20 flex items-center gap-3">
            {userEmail ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onSignOut();
                }}
                className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#022C22] border border-emerald-500/40 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                Sign Out ({userEmail})
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => handleAuthAction('login')}
                  className="flex-1 py-2.5 px-4 text-sm font-medium text-emerald-100 bg-black border border-emerald-500/30 hover:bg-[#022C22]/50 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => handleAuthAction('signup')}
                  className="flex-1 py-2.5 px-4 text-sm font-medium text-white bg-gradient-to-r from-[#022C22] to-emerald-800 border border-emerald-500/45 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
