import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ABOUT_PILLARS, CORE_SERVICES } from './data/companyData';
import { Header, type AuthMode } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { AuthModal } from './components/AuthModal';
import { LegalModal, type LegalDocType } from './components/LegalModal';

const HERO_IMAGE_SRC = '/src/assets/images/hero_jou_engineering_1797509902853.jpg';

export default function App() {
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [activeServiceId, setActiveServiceId] = useState<string>(
    CORE_SERVICES[0].id
  );
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  return (
    <div id="home" className="min-h-screen bg-black text-white relative overflow-x-clip">
      {/* Subtle deep-emerald ambient backdrop gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_75%_50%_at_50%_-10%,rgba(2,44,34,0.85),transparent_70%),radial-gradient(ellipse_55%_45%_at_85%_60%,rgba(2,44,34,0.45),transparent_70%)]"
      />

      <Header
        userEmail={userEmail}
        onOpenAuth={(mode) => setAuthMode(mode)}
        onSignOut={() => setUserEmail(null)}
      />

      <main className="pt-[72px]">
        {/* 1. Hero Section */}
        <section className="border-b border-emerald-500/20">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
                <div className="space-y-6">
                  <p className="text-xs font-medium text-emerald-300">
                    Software Engineering · Cloud Architecture · IT Consulting
                  </p>

                  <h1
                    className="font-bold tracking-tight text-white leading-[1.08] [text-wrap:balance]"
                    style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
                  >
                    Innovative technology systems engineered by{' '}
                    <span className="bg-gradient-to-r from-white via-emerald-200 to-emerald-400 bg-clip-text text-transparent">
                      JOU Technologies Ltd
                    </span>
                    .
                  </h1>

                  <p className="text-base sm:text-lg leading-relaxed text-emerald-100/80 max-w-xl">
                    We partner with forward-thinking enterprises to design
                    custom software, resilient cloud infrastructure, and
                    high-speed web and mobile applications. Every architecture
                    is built for security, long-term maintainability, and
                    measurable operational scale.
                  </p>
                </div>

                <div className="pt-2">
                  <a
                    href="#services"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-white bg-gradient-to-r from-[#022C22] to-emerald-800 hover:from-emerald-900 hover:to-emerald-700 border border-emerald-500/45 shadow-[0_0_24px_rgba(16,185,129,0.25)] hover:shadow-[0_0_32px_rgba(16,185,129,0.4)] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                  >
                    <span>Explore Services</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[420px] w-full overflow-hidden rounded-xl border border-emerald-500/30 bg-[#022C22]/30 shadow-[0_0_40px_rgba(2,44,34,0.65)]">
                  <ResilientImage
                    src={HERO_IMAGE_SRC}
                    alt="JOU Technologies Ltd software and cloud engineering studio"
                    className="w-full h-full object-cover object-left scale-[1.24] origin-left"
                    fallbackLabel="JOU Technologies Ltd Studio"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/55 via-transparent to-[#022C22]/35"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. About Us Section (3-Card Glassmorphism Summary) */}
        <section
          id="about"
          className="py-20 lg:py-28 border-b border-emerald-500/20 bg-gradient-to-b from-black via-[#022C22]/25 to-black"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-emerald-400">About Us</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                Engineered for clarity, speed, and dependable execution
              </h2>
              <p className="text-base leading-relaxed text-emerald-100/75">
                JOU Technologies Ltd combines deep systems engineering with
                disciplined delivery to help businesses ship critical software
                with confidence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ABOUT_PILLARS.map((pillar) => (
                <article
                  key={pillar.number}
                  className="bg-[#022C22]/30 backdrop-blur-md border border-emerald-500/20 hover:border-emerald-400/45 shadow-[0_0_25px_rgba(2,44,34,0.35)] transition-all duration-150 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <p className="text-xs font-mono font-medium text-emerald-400 tabular-nums">
                      {pillar.number}
                    </p>
                    <h3 className="text-xl font-bold tracking-tight text-white">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-emerald-100/80">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Services Section (Interactive 4-Card Grid) */}
        <section id="services" className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-emerald-400">
                Core Services
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                Essential technology capabilities built for enterprise growth
              </h2>
              <p className="text-base leading-relaxed text-emerald-100/75">
                Select any service card below to inspect technical focus areas
                or start a project account with our engineering team.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CORE_SERVICES.map((service) => {
                const isSelected = service.id === activeServiceId;
                return (
                  <article
                    key={service.id}
                    onClick={() => setActiveServiceId(service.id)}
                    className={`rounded-xl p-6 sm:p-8 backdrop-blur-md transition-all duration-150 flex flex-col justify-between gap-6 cursor-pointer ${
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
                          <li key={item} className="flex items-start gap-2.5">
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
                          setAuthMode('signup');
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
            <a
              href="#home"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Home
            </a>
            <a
              href="#about"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              About
            </a>
            <a
              href="#services"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Services
            </a>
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
