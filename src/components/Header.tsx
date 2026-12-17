import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type AuthMode = 'login' | 'signup';

interface HeaderProps {
  userEmail: string | null;
  onOpenAuth: (mode: AuthMode) => void;
  onSignOut: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
];

export function Header({ userEmail, onOpenAuth, onSignOut }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleAuthAction = (mode: AuthMode) => {
    setMobileOpen(false);
    onOpenAuth(mode);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-black/80 backdrop-blur-xl border-b border-emerald-500/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between gap-8">
        {/* Redesigned Brand Logo (Top Left) */}
        <a
          href="#home"
          aria-label="JOU Technologies International Ltd. Home"
          className="inline-flex items-center rounded-lg overflow-hidden border border-emerald-500/25 bg-black shadow-[0_0_18px_rgba(16,185,129,0.18)] hover:border-emerald-400/50 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
        >
          <img
            src="/src/assets/images/jou_logo_emerald_1797541245786.jpg"
            alt="JOU Technologies International Ltd."
            referrerPolicy="no-referrer"
            className="h-12 sm:h-[52px] w-auto object-contain block"
          />
        </a>

        {/* Navigation Links (Center): Home, About, Services */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-emerald-100/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 rounded-sm"
            >
              {link.label}
            </a>
          ))}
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
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm font-medium text-emerald-100/80 hover:text-white whitespace-nowrap"
              >
                {link.label}
              </a>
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
