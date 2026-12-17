export interface CoreService {
  id: string;
  number: string;
  title: string;
  summary: string;
  highlights: string[];
}

export const CORE_SERVICES: CoreService[] = [
  {
    id: 'software-development',
    number: '01',
    title: 'Software Development',
    summary:
      'Custom web, mobile, and enterprise software built with clean architecture, strong type safety, and reliable performance.',
    highlights: [
      'Full-stack web and mobile applications',
      'REST and GraphQL API engineering',
      'Automated testing and release pipelines',
    ],
  },
  {
    id: 'cloud-infrastructure',
    number: '02',
    title: 'Cloud & Infrastructure',
    summary:
      'Scalable cloud hosting, architecture migration, and infrastructure automation engineered for high availability.',
    highlights: [
      'AWS, GCP, and Azure cloud deployment',
      'Container orchestration and CI/CD',
      'Uptime monitoring and cost optimization',
    ],
  },
  {
    id: 'cybersecurity',
    number: '03',
    title: 'Cybersecurity',
    summary:
      'Practical security controls, vulnerability assessments, and identity governance to protect systems and client data.',
    highlights: [
      'Application and network security audits',
      'Encryption, SSO, and access control',
      'Compliance readiness and threat monitoring',
    ],
  },
  {
    id: 'it-consulting',
    number: '04',
    title: 'IT Consulting & Strategy',
    summary:
      'Clear technical roadmaps, system architecture reviews, and technology advisory aligned with business growth.',
    highlights: [
      'Technology stack and vendor evaluation',
      'Legacy system modernization planning',
      'Technical due diligence and scaling plans',
    ],
  },
  {
    id: 'ui-ux-design',
    number: '05',
    title: 'UI/UX & Product Design',
    summary:
      'Intuitive user interfaces, accessible design systems, and interactive prototypes crafted for everyday usability.',
    highlights: [
      'Wireframing and interactive prototypes',
      'Accessible WCAG-compliant design systems',
      'User research and usability refinement',
    ],
  },
];

export const ABOUT_PRINCIPLES = [
  {
    number: '01',
    title: 'Engineering Rigor',
    detail:
      'We write maintainable, well-tested software systems designed to scale cleanly as your organization grows.',
  },
  {
    number: '02',
    title: 'Security by Default',
    detail:
      'Data protection, access control, and reliable infrastructure practices are built into every project from day one.',
  },
  {
    number: '03',
    title: 'Transparent Delivery',
    detail:
      'Clear milestones, direct communication with senior engineers, and predictable outcomes without unnecessary complexity.',
  },
];
