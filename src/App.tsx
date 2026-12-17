import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { ABOUT_PRINCIPLES, CORE_SERVICES } from './data/companyData';
import { Header, type AuthMode } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { AuthModal } from './components/AuthModal';
import { LegalModal, type LegalDocType } from './components/LegalModal';

const HERO_IMAGE_SRC = '/src/assets/images/hero_jou_engineering_1797509902853.jpg';
const ABOUT_IMAGE_SRC = '/src/assets/images/case_enterprise_platform_1797509902969.jpg';

export default function App() {
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  return (
    <div id="home" className="min-h-screen bg-[#090D16] text-slate-100">
      <Header
        userEmail={userEmail}
        onOpenAuth={(mode) => setAuthMode(mode)}
        onSignOut={() => setUserEmail(null)}
      />

      <main>
        {/* Home / Hero */}
        <section className="border-b border-slate-800/80">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
                <div className="space-y-6">
                  <p className="text-xs font-medium text-slate-400">
                    J.O.U Technologies Ltd · Software, Cloud & Security
                  </p>

                  <h1
                    className="font-bold tracking-tight text-white leading-[1.08] [text-wrap:balance]"
                    style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
                  >
                    Reliable technology built for modern businesses.
                  </h1>

                  <p className="text-base sm:text-lg leading-relaxed text-slate-300 max-w-xl">
                    We design, build, and secure software applications, cloud
                    infrastructure, and digital products that help companies
                    operate with speed and confidence.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <button
                    type="button"
                    onClick={() => setAuthMode('signup')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#services"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
                  >
                    <span>Explore Services</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[420px] w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
                  <ResilientImage
                    src={HERO_IMAGE_SRC}
                    alt="J.O.U Technologies Ltd engineering studio"
                    className="w-full h-full object-cover object-left scale-[1.24] origin-left"
                    fallbackLabel="J.O.U Technologies Engineering Studio"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services: 5 Core Tech Company Services */}
        <section id="services" className="py-20 lg:py-28 border-b border-slate-800/80">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-blue-400">
                Core Services
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                Five essential technology services under one roof
              </h2>
              <p className="text-base leading-relaxed text-slate-400">
                Focused engineering, cloud, security, and design capabilities
                structured for businesses at every stage.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
              {CORE_SERVICES.map((service, index) => {
                const spanClass =
                  index < 2 ? 'md:col-span-3' : 'md:col-span-2';
                return (
                  <article
                    key={service.id}
                    className={`${spanClass} bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-colors duration-150 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6`}
                  >
                    <div className="space-y-4">
                      <p className="text-xs font-mono font-medium text-slate-400 tabular-nums">
                        {service.number}
                      </p>

                      <h3 className="text-xl font-bold tracking-tight text-white">
                        {service.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-slate-300">
                        {service.summary}
                      </p>

                      <ul className="pt-4 border-t border-slate-800/90 space-y-2.5 text-sm text-slate-300">
                        {service.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <Check
                              className="w-4 h-4 text-blue-400 shrink-0 mt-0.5"
                              strokeWidth={2}
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-slate-800/80">
                      <button
                        type="button"
                        onClick={() => setAuthMode('signup')}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors duration-150 whitespace-nowrap cursor-pointer"
                      >
                        <span>Request Service</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 lg:py-28 bg-slate-950/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
              <div className="lg:col-span-5">
                <div className="h-full min-h-[300px] overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
                  <ResilientImage
                    src={ABOUT_IMAGE_SRC}
                    alt="J.O.U Technologies Ltd engineers collaborating on architecture blueprints"
                    className="w-full h-full object-cover"
                    fallbackLabel="J.O.U Technologies Engineering Team"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <p className="text-sm font-medium text-blue-400">
                    About J.O.U Technologies Ltd
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                    An engineering partner focused on clarity and long-term reliability
                  </h2>
                  <p className="text-base leading-relaxed text-slate-300">
                    J.O.U Technologies Ltd is a technology company dedicated to
                    helping organizations build dependable software, modernize
                    cloud infrastructure, and protect critical digital systems.
                    Our engineers and designers work directly alongside your
                    team from initial planning through production launch.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-800">
                  {ABOUT_PRINCIPLES.map((principle) => (
                    <div
                      key={principle.number}
                      className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-2"
                    >
                      <p className="text-xs font-mono text-slate-400 tabular-nums">
                        {principle.number}
                      </p>
                      <h3 className="text-base font-semibold text-white">
                        {principle.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-400">
                        {principle.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-800 bg-[#090D16] py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p
              className="text-base font-bold tracking-tight text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              J.O.U Technologies Ltd
            </p>
            <p className="text-xs text-slate-400">
              © 2026 J.O.U Technologies Ltd. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-400">
            <a
              href="#home"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Home
            </a>
            <a
              href="#services"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Services
            </a>
            <a
              href="#about"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              About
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
