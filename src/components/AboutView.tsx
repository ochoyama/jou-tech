import { ArrowRight, Globe, Layers, ShieldCheck } from 'lucide-react';
import { ABOUT_PILLARS } from '../data/companyData';

interface AboutViewProps {
  onExploreServices: () => void;
  onGoContact: () => void;
}

const ABOUT_FACTS = [
  {
    icon: ShieldCheck,
    title: 'Security-First Architecture',
    detail:
      'Least-privilege IAM, automated vulnerability scanning, and end-to-end encryption across every client deployment.',
  },
  {
    icon: Layers,
    title: 'Full Lifecycle Ownership',
    detail:
      'From initial discovery blueprints to cloud production operations, a single senior engineering team stays accountable.',
  },
  {
    icon: Globe,
    title: 'Cross-Region Delivery',
    detail:
      'Engineering hubs across London and Lagos supporting enterprise clients across Europe, North America, and Africa.',
  },
];

export function AboutView({
  onExploreServices,
  onGoContact,
}: AboutViewProps) {
  return (
    <section className="py-14 lg:py-24 min-h-[calc(100vh-160px)] bg-gradient-to-b from-black via-[#022C22]/25 to-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-14">
        <div className="space-y-6">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium text-emerald-400">About Us</p>
            <h1
              className="font-bold tracking-tight text-white leading-[1.08] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.25rem)' }}
            >
              Engineering clarity and long-term reliability at{' '}
              <span className="bg-gradient-to-r from-white via-emerald-200 to-emerald-400 bg-clip-text text-transparent">
                JOU Technologies Ltd
              </span>
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-emerald-100/80">
              JOU Technologies Ltd is a modern technology consultancy and
              software engineering company helping businesses build resilient
              applications, scalable cloud infrastructure, and intuitive digital
              products.
            </p>
          </div>
        </div>

        {/* 3-Card Summary: Vision, Technical Agility, Reliable Service Delivery */}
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
                <h2 className="text-xl font-bold tracking-tight text-white">
                  {pillar.title}
                </h2>
                <p className="text-sm leading-relaxed text-emerald-100/80">
                  {pillar.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Engineering Principles Strip */}
        <div className="bg-[#022C22]/20 backdrop-blur-md border border-emerald-500/20 rounded-xl p-6 sm:p-10 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-white">
              How Our Engineering Teams Operate
            </h2>
            <p className="text-sm leading-relaxed text-emerald-100/75">
              Every engagement follows transparent sprint milestones, clean code
              ownership, and production-grade observability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-emerald-500/20">
            {ABOUT_FACTS.map((fact) => {
              const Icon = fact.icon;
              return (
                <div key={fact.title} className="space-y-2.5">
                  <Icon
                    className="w-5 h-5 text-emerald-400"
                    strokeWidth={1.75}
                  />
                  <h3 className="text-base font-semibold text-white">
                    {fact.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-emerald-100/75">
                    {fact.detail}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="pt-6 border-t border-emerald-500/20 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onGoContact}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-[#022C22] to-emerald-800 hover:from-emerald-900 hover:to-emerald-700 border border-emerald-500/45 shadow-[0_0_24px_rgba(16,185,129,0.25)] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Contact Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onExploreServices}
              className="text-sm font-medium text-emerald-200 hover:text-white underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 py-2 cursor-pointer"
            >
              Explore Core Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
