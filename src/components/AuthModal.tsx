import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import type { AuthMode } from './Header';

interface AuthModalProps {
  mode: AuthMode | null;
  onClose: () => void;
  onSwitchMode: (mode: AuthMode) => void;
  onAuthenticated: (email: string) => void;
}

interface AuthErrors {
  fullName?: string;
  email?: string;
  password?: string;
}

export function AuthModal({
  mode,
  onClose,
  onSwitchMode,
  onAuthenticated,
}: AuthModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<AuthErrors>({});
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    setErrors({});
    setSuccessMessage(null);
  }, [mode]);

  useEffect(() => {
    if (!mode) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mode, onClose]);

  if (!mode) return null;

  const isSignUp = mode === 'signup';

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: AuthErrors = {};

    if (isSignUp && fullName.trim().length < 2) {
      nextErrors.fullName = 'Enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const cleanEmail = email.trim();
    onAuthenticated(cleanEmail);
    setSuccessMessage(
      isSignUp
        ? `Account created for ${cleanEmail}.`
        : `Signed in as ${cleanEmail}.`
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-gradient-to-b from-[#022C22]/90 to-black/95 backdrop-blur-xl border border-emerald-500/35 shadow-[0_0_40px_rgba(2,44,34,0.8)] rounded-xl overflow-hidden text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-emerald-500/20">
          <h3 id="auth-modal-title" className="text-lg font-bold text-white">
            {isSignUp ? 'Create Account' : 'Client Login'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close authentication dialog"
            className="inline-flex items-center justify-center w-10 h-10 text-emerald-200/70 hover:text-white hover:bg-emerald-950/60 rounded-lg transition-colors duration-150 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-2 gap-1 p-1 bg-black/70 border border-emerald-500/20 rounded-lg mb-6">
            <button
              type="button"
              onClick={() => onSwitchMode('login')}
              className={`py-2 text-xs font-medium rounded-md transition-colors duration-150 cursor-pointer ${
                !isSignUp
                  ? 'bg-[#022C22] text-white border border-emerald-500/30'
                  : 'text-emerald-100/70 hover:text-white'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => onSwitchMode('signup')}
              className={`py-2 text-xs font-medium rounded-md transition-colors duration-150 cursor-pointer ${
                isSignUp
                  ? 'bg-[#022C22] text-white border border-emerald-500/30'
                  : 'text-emerald-100/70 hover:text-white'
              }`}
            >
              Sign Up
            </button>
          </div>

          {successMessage ? (
            <div className="space-y-5 py-2" role="status" aria-live="polite">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    {successMessage}
                  </p>
                  <p className="mt-1 text-xs text-emerald-100/70">
                    Welcome to the JOU Technologies Ltd client portal.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 px-4 text-sm font-medium text-white bg-gradient-to-r from-[#022C22] to-emerald-800 hover:from-emerald-900 hover:to-emerald-700 border border-emerald-500/45 rounded-lg transition-all duration-150 cursor-pointer"
              >
                Continue
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {isSignUp && (
                <div>
                  <label
                    htmlFor="auth-full-name"
                    className="block text-sm font-medium text-emerald-100 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="auth-full-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) {
                        setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }
                    }}
                    placeholder="Adaeze Okafor"
                    className="w-full h-11 px-3.5 text-sm text-white placeholder:text-emerald-200/40 bg-black/70 border border-emerald-500/25 rounded-lg focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-sm font-medium text-emerald-100 mb-1.5"
                >
                  Work Email
                </label>
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  placeholder="name@company.com"
                  className="w-full h-11 px-3.5 text-sm text-white placeholder:text-emerald-200/40 bg-black/70 border border-emerald-500/25 rounded-lg focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
                />
                {errors.email && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="auth-password"
                  className="block text-sm font-medium text-emerald-100 mb-1.5"
                >
                  Password
                </label>
                <input
                  id="auth-password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) {
                      setErrors((prev) => ({ ...prev, password: undefined }));
                    }
                  }}
                  placeholder="Minimum 8 characters"
                  className="w-full h-11 px-3.5 text-sm text-white placeholder:text-emerald-200/40 bg-black/70 border border-emerald-500/25 rounded-lg focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
                />
                {errors.password && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.password}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-2.5 px-4 text-sm font-medium text-white bg-gradient-to-r from-[#022C22] to-emerald-800 hover:from-emerald-900 hover:to-emerald-700 border border-emerald-500/45 shadow-[0_0_20px_rgba(16,185,129,0.2)] rounded-lg transition-all duration-150 cursor-pointer"
              >
                {isSignUp ? 'Create Account' : 'Sign In'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
