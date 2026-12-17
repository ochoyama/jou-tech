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
    id: 'it-consulting',
    number: '04',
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
