export const COMPANY = {
  name: 'AI Solutions',
  tagline: 'Engineering Intelligence. Building What’s Next.',
  summary:
    'We engineer AI-powered systems, intelligent automation, and scalable software infrastructure that help businesses operate smarter and grow faster.',
  email: 'ghaithsoltani36@email.com',
  location: 'Tunis, Tunisia',
  markets: ['Tunisia', 'Europe', 'United States', 'Canada', 'International Markets'],
  siteUrl: 'https://nexorel.github.io',
  githubPrimary: 'https://github.com/ghaithsoltani',
  githubOrg: 'https://github.com/nexorel',
  contactEndpoint:
    import.meta.env.VITE_CONTACT_ENDPOINT?.trim() ||
    'https://formsubmit.co/ajax/ghaithsoltani36@email.com',
} as const;

export const NAV_LINKS = [
  { label: 'Ecosystem', href: '#ecosystem' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'AI Agents', href: '#agents' },
  { label: 'Infrastructure', href: '#infrastructure' },
  { label: 'Approach', href: '#approach' },
  { label: 'Work', href: '#work' },
] as const;

export interface PrincipleItem {
  code: string;
  title: string;
  summary: string;
  detail: string;
}

export const PRINCIPLES: PrincipleItem[] = [
  {
    code: '01',
    title: 'Engineering Before Hype',
    summary: 'Every system starts with requirements, architecture diagrams, failure modes, and measurable acceptance criteria.',
    detail: 'We avoid trend-driven demos that break outside controlled prompts. Models are wrapped in typed contracts, retries, validation, and observability.',
  },
  {
    code: '02',
    title: 'Automation With Purpose',
    summary: 'Automate high-friction operational paths where human judgment adds little value—keep humans in the loop where stakes are high.',
    detail: 'From document ingestion to multi-system sync, workflows are designed to be inspectable, reversible, and easy for teams to maintain.',
  },
  {
    code: '03',
    title: 'Systems Designed to Scale',
    summary: 'Clean interfaces, stateless services, containerized deployments, and relational schemas that survive real traffic growth.',
    detail: 'Whether deploying a single service on Linux or orchestrating workloads in Kubernetes, infrastructure remains declarative and reproducible.',
  },
  {
    code: '04',
    title: 'Practical AI Implementation',
    summary: 'Match the model and architecture to the actual job—local open-weights models, frontier APIs, or deterministic code.',
    detail: 'When a SQL query or rule engine outperforms an LLM, we build the simpler, faster, more reliable engineering solution.',
  },
  {
    code: '05',
    title: 'Technology That Solves Real Problems',
    summary: 'Software exists to compress manual hours, unify disconnected tools, and give decision-makers reliable operational visibility.',
    detail: 'Every milestone ties back to concrete engineering deliverables and real repository artifacts you can inspect directly.',
  },
];

export const TARGET_AUDIENCES = [
  'Startups',
  'Small & Medium Businesses',
  'Founders & CEOs',
  'CTOs & Engineering Leads',
  'Operations Managers',
  'AI-Adopting Organizations',
];

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: '01',
    title: 'Understand',
    description:
      'Audit existing workflows, software bottlenecks, data sources, and operational constraints before proposing a single line of code.',
    deliverable: 'Problem brief & integration map',
  },
  {
    number: '02',
    title: 'Architect',
    description:
      'Design the target system topology—selecting models, API contracts, data stores, automation orchestration, and security boundaries.',
    deliverable: 'Technical architecture & roadmap',
  },
  {
    number: '03',
    title: 'Engineer',
    description:
      'Build clean backend APIs, AI agents, RAG pipelines, n8n workflows, and frontend interfaces with strict typing and version control.',
    deliverable: 'Tested codebase & containers',
  },
  {
    number: '04',
    title: 'Integrate',
    description:
      'Connect the engineered solution to CRMs, ERPs, databases, internal tools, and CI/CD pipelines with monitoring and guardrails.',
    deliverable: 'Live integration & runbooks',
  },
  {
    number: '05',
    title: 'Optimize',
    description:
      'Instrument latency, error rates, retrieval quality, and deployment reliability—refining throughput and long-term maintainability.',
    deliverable: 'Observability & scaling plan',
  },
];
