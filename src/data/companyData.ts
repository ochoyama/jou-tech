export interface AboutPillar {
  number: string;
  title: string;
  description: string;
}

export interface CoreService {
  id: string;
  number: string;
  title: string;
  summary: string;
  capabilities: string[];
  outcome: string;
}

export interface TestimonialItem {
  id: string;
  serviceArea: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  impactMetric: string;
}

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    number: '01',
    title: 'Company Vision',
    description:
      'We build resilient digital foundations that help ambitious organizations modernize legacy workflows and scale into global markets.',
  },
  {
    number: '02',
    title: 'Technical Agility',
    description:
      'Lean engineering squads adapt quickly to evolving product requirements using clean architecture, automated testing, and modular cloud tooling.',
  },
  {
    number: '03',
    title: 'Reliable Service Delivery',
    description:
      'Every milestone is backed by transparent communication, production-grade security practices, and predictable on-time execution.',
  },
];

export const CORE_SERVICES: CoreService[] = [
  {
    id: 'custom-software',
    number: '01',
    title: 'Custom Software Engineering',
    summary:
      'Bespoke backend platforms, internal operational tools, and high-throughput APIs engineered for long-term maintainability.',
    capabilities: [
      'Domain-driven system architecture and clean TypeScript/Go services',
      'Event-driven integrations and real-time data processing',
      'Automated test suites and continuous delivery pipelines',
    ],
    outcome: 'Built for maintainability, security, and long-term codebase ownership.',
  },
  {
    id: 'cloud-devops',
    number: '02',
    title: 'Cloud Infrastructure & DevOps',
    summary:
      'Fault-tolerant multi-region cloud environments, declarative infrastructure-as-code, and automated deployment governance.',
    capabilities: [
      'AWS, GCP, and Kubernetes orchestration with Terraform',
      'Zero-downtime CI/CD pipelines and automated rollbacks',
      'Observability, cost optimization, and SLA uptime engineering',
    ],
    outcome: 'Engineered for high availability and predictable infrastructure spend.',
  },
  {
    id: 'web-mobile',
    number: '03',
    title: 'Web & Mobile Applications',
    summary:
      'Fast, accessible web platforms and cross-platform mobile applications designed for seamless user experiences across every screen.',
    capabilities: [
      'Responsive React, Next.js, and native-grade mobile interfaces',
      'Accessible WCAG AA design systems and dark-mode polish',
      'Offline-resilient state sync and sub-second page responsiveness',
    ],
    outcome: 'Crafted for clarity, speed, and consistent cross-device usability.',
  },
  {
    id: 'ai-services',
    number: '04',
    title: 'AI Services & Intelligent Systems',
    summary:
      'Production AI assistants, retrieval-augmented knowledge search, and automated document and workflow intelligence tailored to enterprise data.',
    capabilities: [
      'Custom LLM integrations and tool-connected enterprise agents',
      'Grounded knowledge search with vector indexing and citation trails',
      'Model evaluation suites, guardrails, and latency optimization',
    ],
    outcome: 'Designed for verifiable accuracy, data privacy, and real workflow ROI.',
  },
  {
    id: 'it-consulting',
    number: '05',
    title: 'IT Strategy & Enterprise Consulting',
    summary:
      'Executive technology roadmaps, architecture audits, and modernization guidance tailored to measurable business outcomes.',
    capabilities: [
      'System bottleneck audits and legacy migration blueprints',
      'Security posture reviews and compliance readiness planning',
      'Vendor selection, team scaling, and technical due diligence',
    ],
    outcome: 'Clear technical direction before committing engineering capital.',
  },
];

export const CLIENT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'payledger',
    serviceArea: 'Cloud Infrastructure & DevOps',
    quote:
      'Before partnering with JOU Technologies Ltd, end-of-day settlement runs routinely delayed merchant payouts by 40 minutes. After their multi-region cloud migration, clearing finishes in under 4 minutes and our monthly compute spend fell by 58%.',
    author: 'Chidi Nwosu',
    role: 'VP of Platform Engineering',
    organization: 'PayLedger Clearing Services',
    impactMetric: '-58% Cloud Spend in 90 Days',
  },
  {
    id: 'meridian',
    serviceArea: 'Web & Mobile Applications',
    quote:
      'Our logistics coordinators used to juggle four disconnected legacy portals just to clear one shipment. JOU Technologies consolidated our dispatch workflow into a single fast web application, cutting booking errors by 88% in two months.',
    author: 'Hannah Lindqvist',
    role: 'Director of Digital Operations',
    organization: 'Meridian Freight Corridor',
    impactMetric: '-88% Dispatch Booking Errors',
  },
  {
    id: 'northbridge',
    serviceArea: 'Custom Software Engineering',
    quote:
      'We needed an auditable API gateway and automated compliance reporting ahead of enterprise procurement. Their engineering team shipped clean, well-tested production code on schedule and trained our internal developers during handover.',
    author: 'David Okonkwo',
    role: 'Chief Technology Officer',
    organization: 'Northbridge Financial Systems',
    impactMetric: '3.2x Faster Release Cadence',
  },
];
