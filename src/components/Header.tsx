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
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
];

export function Header({ userEmail, onOpenAuth, onSignOut }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleAuthAction = (mode: AuthMode) => {
    setMobileOpen(false);
    onOpenAuth(mode);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#090D16]/90 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Uploaded Company Logo */}
        <a
          href="#home"
          aria-label="J.O.U Technologies International Ltd. Home"
          className="inline-flex items-center bg-white rounded-lg px-2 py-1 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
        >
          <img
            src="/assets/aistudio/Gemini_Generated_Image_282fy1282fy1282f_a6c3773e.jpg"
            alt="J.O.U Technologies International Ltd."
            className="h-9 w-auto object-contain"
          />
        </a>

        {/* Nav links: Home, Services, About */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Auth Actions: Login & Sign Up */}
        <div className="flex items-center gap-3 shrink-0">
          {userEmail ? (
            <div className="hidden sm:flex items-center gap-4">
              <span className="text-xs font-medium text-slate-300 max-w-[180px] truncate">
                {userEmail}
              </span>
              <button
                type="button"
                onClick={onSignOut}
                className="px-4 py-2 text-sm font-medium text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleAuthAction('login')}
                className="px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 rounded-lg"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => handleAuthAction('signup')}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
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
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-800 bg-[#090D16] px-6 py-4 space-y-3">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm font-medium text-slate-300 hover:text-white whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-slate-800 flex items-center gap-3">
            {userEmail ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onSignOut();
                }}
                className="w-full py-2.5 px-4 text-sm font-medium text-slate-200 bg-slate-900 border border-slate-700 hover:bg-slate-800 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                Sign Out ({userEmail})
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => handleAuthAction('login')}
                  className="flex-1 py-2.5 px-4 text-sm font-medium text-slate-200 bg-slate-900 border border-slate-700 hover:bg-slate-800 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => handleAuthAction('signup')}
                  className="flex-1 py-2.5 px-4 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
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
