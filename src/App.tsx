import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CLIENT_TESTIMONIALS, CORE_SERVICES } from './data/companyData';
import { Header, type AuthMode, type PageView } from './components/Header';
import { AboutView } from './components/AboutView';
import { AuthModal } from './components/AuthModal';
import { ContactSection } from './components/ContactSection';
import { LegalModal, type LegalDocType } from './components/LegalModal';

function getInitialViewFromHash(): PageView {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'about') return 'about';
  if (hash === 'contact') return 'contact';
  return 'home';
}

export default function App() {
  const [activeView, setActiveView] = useState<PageView>(
    getInitialViewFromHash
  );
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [activeServiceId, setActiveServiceId] = useState<string>(
    CORE_SERVICES[0].id
  );
  const [preselectedService, setPreselectedService] = useState<
    string | undefined
  >(undefined);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const contactInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash === 'about') {
        setActiveView('about');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === 'contact') {
        setActiveView('contact');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setActiveView('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToView = (view: PageView, sectionId?: string) => {
    setActiveView(view);

    if (view === 'about') {
      window.history.pushState(null, '', '#about');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (view === 'contact') {
      window.history.pushState(null, '', '#contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.setTimeout(() => {
        contactInputRef.current?.focus({ preventScroll: true });
      }, 200);
      return;
    }

    const nextHash = sectionId ? `#${sectionId}` : '#home';
    window.history.pushState(null, '', nextHash);

    if (sectionId && sectionId !== 'home') {
      window.setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRequestService = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    navigateToView('contact');
  };

  return (
    <div id="home" className="min-h-screen bg-black text-white relative overflow-x-clip flex flex-col">
      {/* Subtle deep-emerald ambient backdrop gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_75%_50%_at_50%_-10%,rgba(2,44,34,0.85),transparent_70%),radial-gradient(ellipse_55%_45%_at_85%_60%,rgba(2,44,34,0.45),transparent_70%)]"
      />

      <Header
        activeView={activeView}
        userEmail={userEmail}
        onNavigateView={navigateToView}
        onOpenAuth={(mode) => setAuthMode(mode)}
        onSignOut={() => setUserEmail(null)}
      />

      <main className="pt-[72px] flex-1">
        {activeView === 'about' && (
          <AboutView
            onExploreServices={() => navigateToView('home', 'services')}
            onGoContact={() => navigateToView('contact')}
          />
        )}

        {activeView === 'contact' && (
          <ContactSection
            preselectedService={preselectedService}
            inputRef={contactInputRef}
          />
        )}

        {activeView === 'home' && (
          <>
            {/* 1. Hero Section */}
            <section className="border-b border-emerald-500/20">
              <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-32">
                <div className="max-w-4xl space-y-8">
                  <div className="space-y-6">
                    <p className="text-xs font-medium text-emerald-300">
                      Software Engineering · Cloud Architecture · AI & IT
                      Consulting
                    </p>

                    <h1
                      className="font-bold tracking-tight text-white leading-[1.08] [text-wrap:balance]"
                      style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.85rem)' }}
                    >
                      Innovative technology systems engineered by{' '}
                      <span className="bg-gradient-to-r from-white via-emerald-200 to-emerald-400 bg-clip-text text-transparent">
                        JOU Technologies Ltd
                      </span>
                      .
                    </h1>

                    <p className="text-base sm:text-lg leading-relaxed text-emerald-100/80 max-w-2xl">
                      We partner with forward-thinking enterprises to design
                      custom software, resilient cloud infrastructure, AI-driven
                      automation, and high-speed web and mobile applications.
                      Every architecture is built for security, long-term
                      maintainability, and measurable operational scale.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <a
                      href="#services"
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-white bg-gradient-to-r from-[#022C22] to-emerald-800 hover:from-emerald-900 hover:to-emerald-700 border border-emerald-500/45 shadow-[0_0_24px_rgba(16,185,129,0.25)] hover:shadow-[0_0_32px_rgba(16,185,129,0.4)] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                    >
                      <span>Explore Services</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>

                    <button
                      type="button"
                      onClick={() => navigateToView('contact')}
                      className="text-sm font-medium text-emerald-200 hover:text-white underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 py-2 cursor-pointer"
                    >
                      Contact Our Team
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Services Section (Interactive 5-Card Grid) */}
            <section
              id="services"
              className="py-20 lg:py-28 border-b border-emerald-500/20"
            >
              <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-12">
                <div className="max-w-2xl space-y-3">
                  <p className="text-sm font-medium text-emerald-400">
                    Core Services
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                    Essential technology capabilities built for enterprise
                    growth
                  </h2>
                  <p className="text-base leading-relaxed text-emerald-100/75">
                    Select any service card below to inspect technical focus
                    areas or request a tailored proposal from our engineering
                    team.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
                  {CORE_SERVICES.map((service, index) => {
                    const isSelected = service.id === activeServiceId;
                    const spanClass =
                      index < 2 ? 'md:col-span-3' : 'md:col-span-2';
                    return (
                      <article
                        key={service.id}
                        onClick={() => setActiveServiceId(service.id)}
                        className={`${spanClass} rounded-xl p-6 sm:p-8 backdrop-blur-md transition-all duration-150 flex flex-col justify-between gap-6 cursor-pointer ${
                          isSelected
                            ? 'bg-gradient-to-br from-[#022C22]/75 to-black/90 border border-emerald-400/60 shadow-[0_0_32px_rgba(16,185,129,0.2)]'
                            : 'bg-[#022C22]/25 border border-emerald-500/20 hover:border-emerald-400/45'
                        }`}
                      >
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-4">
                            <p className="text-xs font-mono font-medium text-emerald-400 tabular-nums">
                              {service.number}
                            </p>
                            {isSelected && (
                              <span className="text-xs font-medium text-emerald-300">
                                Selected Focus
                              </span>
                            )}
                          </div>

                          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveServiceId(service.id);
                              }}
                              className="text-left hover:text-emerald-300 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 rounded-sm"
                            >
                              {service.title}
                            </button>
                          </h3>

                          <p className="text-sm leading-relaxed text-emerald-100/80">
                            {service.summary}
                          </p>

                          <ul className="pt-4 border-t border-emerald-500/20 space-y-2.5 text-sm text-emerald-50/90">
                            {service.capabilities.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5"
                              >
                                <Check
                                  className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                                  strokeWidth={2}
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-4 border-t border-emerald-500/20 flex flex-wrap items-center justify-between gap-4">
                          <p className="text-xs text-emerald-200/75">
                            {service.outcome}
                          </p>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveServiceId(service.id);
                              handleRequestService(service.title);
                            }}
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>Start Project</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 3. Client Testimonials Section */}
            <section id="testimonials" className="py-20 lg:py-28 bg-black">
              <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-12">
                <div className="max-w-2xl space-y-3">
                  <p className="text-sm font-medium text-emerald-400">
                    Client Testimonials
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                    Verified results from technology leaders we partner with
                  </h2>
                  <p className="text-base leading-relaxed text-emerald-100/75">
                    How engineering and operations executives experience working
                    with JOU Technologies Ltd from architecture through
                    production.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                  {CLIENT_TESTIMONIALS.map((item) => (
                    <article
                      key={item.id}
                      className="bg-[#022C22]/25 backdrop-blur-md border border-emerald-500/20 hover:border-emerald-400/45 shadow-[0_0_24px_rgba(2,44,34,0.3)] transition-all duration-150 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="text-emerald-300 font-medium">
                            {item.serviceArea}
                          </span>
                          <span className="font-mono text-emerald-400 tabular-nums whitespace-nowrap">
                            {item.impactMetric}
                          </span>
                        </div>

                        <blockquote className="text-sm sm:text-base leading-relaxed text-emerald-50/90">
                          “{item.quote}”
                        </blockquote>
                      </div>

                      <footer className="pt-5 border-t border-emerald-500/20 space-y-1">
                        <p className="text-sm font-semibold text-white">
                          {item.author}
                        </p>
                        <p className="text-xs text-emerald-100/70">
                          {item.role} · {item.organization}
                        </p>
                      </footer>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-emerald-500/20 bg-black py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p
              className="text-base font-bold tracking-tight text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="text-emerald-400">JOU</span> Technologies Ltd
            </p>
            <p className="text-xs text-emerald-100/60">
              © 2026 JOU Technologies Ltd. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-emerald-100/70">
            <button
              type="button"
              onClick={() => navigateToView('home', 'home')}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navigateToView('about')}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => navigateToView('home', 'services')}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => navigateToView('home', 'testimonials')}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Testimonials
            </button>
            <button
              type="button"
              onClick={() => navigateToView('contact')}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc('privacy')}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc('terms')}
              className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </footer>

      <AuthModal
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onSwitchMode={(nextMode) => setAuthMode(nextMode)}
        onAuthenticated={(authenticatedEmail) => setUserEmail(authenticatedEmail)}
      />

      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
