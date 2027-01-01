export type TechCategory =
  | 'All'
  | 'AI & ML'
  | 'Infrastructure'
  | 'Automation'
  | 'Cloud & Observability'
  | 'Data';

export type TechIconKey =
  | 'nvidia'
  | 'huggingface'
  | 'openai'
  | 'anthropic'
  | 'ollama'
  | 'amd'
  | 'docker'
  | 'kubernetes'
  | 'linux'
  | 'terraform'
  | 'n8n'
  | 'apis'
  | 'github-actions'
  | 'aws'
  | 'cloudflare'
  | 'prometheus'
  | 'grafana'
  | 'postgresql'
  | 'redis'
  | 'vectordb';

export interface TechItem {
  id: TechIconKey;
  name: string;
  category: Exclude<TechCategory, 'All'>;
  role: string;
  usage: string;
}

export const TECH_CATEGORIES: TechCategory[] = [
  'All',
  'AI & ML',
  'Infrastructure',
  'Automation',
  'Cloud & Observability',
  'Data',
];

export const TECHNOLOGIES: TechItem[] = [
  {
    id: 'nvidia',
    name: 'NVIDIA',
    category: 'AI & ML',
    role: 'Accelerated Compute',
    usage: 'GPU runtime architecture concepts and CUDA-backed inference environments.',
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    category: 'AI & ML',
    role: 'Open Models & Datasets',
    usage: 'Open-weights model evaluation, embedding selection, and transformer pipelines.',
  },
  {
    id: 'openai',
    name: 'OpenAI',
    category: 'AI & ML',
    role: 'LLM APIs',
    usage: 'Structured JSON extraction, tool-calling agents, and production LLM integration.',
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    category: 'AI & ML',
    role: 'Reasoning & Agents',
    usage: 'Reliable long-context document analysis, coding workflows, and agent orchestration.',
  },
  {
    id: 'ollama',
    name: 'Ollama',
    category: 'AI & ML',
    role: 'Local AI Deployment',
    usage: 'Self-hosted, privacy-first local LLM inference for internal business tooling.',
  },
  {
    id: 'amd',
    name: 'AMD',
    category: 'Infrastructure',
    role: 'Compute Hardware',
    usage: 'Multi-vendor compute planning for cloud inference and virtualized workloads.',
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'Infrastructure',
    role: 'Containerization',
    usage: 'Reproducible multi-stage container builds and isolated service environments.',
  },
  {
    id: 'kubernetes',
    name: 'Kubernetes',
    category: 'Infrastructure',
    role: 'Orchestration',
    usage: 'Declarative deployments, ingress routing, health probes, and rolling updates.',
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'Infrastructure',
    role: 'Systems & Hardening',
    usage: 'Server administration, CIS baseline auditing, SSH hardening, and firewall policy.',
  },
  {
    id: 'terraform',
    name: 'Terraform',
    category: 'Infrastructure',
    role: 'Infrastructure as Code',
    usage: 'Version-controlled VPCs, compute instances, networking, and repeatable cloud stacks.',
  },
  {
    id: 'n8n',
    name: 'n8n',
    category: 'Automation',
    role: 'Workflow Orchestration',
    usage: 'Self-hosted and cloud multi-system automations connecting webhooks, LLMs, and APIs.',
  },
  {
    id: 'apis',
    name: 'REST & Webhooks',
    category: 'Automation',
    role: 'System Connectivity',
    usage: 'Typed OpenAPI endpoints, event-driven webhooks, and third-party SaaS integration.',
  },
  {
    id: 'github-actions',
    name: 'GitHub Actions',
    category: 'Automation',
    role: 'CI/CD Automation',
    usage: 'Automated linting, tests, container builds, security gates, and zero-touch releases.',
  },
  {
    id: 'aws',
    name: 'AWS',
    category: 'Cloud & Observability',
    role: 'Cloud Platform',
    usage: 'EC2, VPC networking, load balancing, storage, and containerized cloud architectures.',
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare',
    category: 'Cloud & Observability',
    role: 'Edge & Security',
    usage: 'DNS, TLS termination, edge routing, caching, and web application protection.',
  },
  {
    id: 'prometheus',
    name: 'Prometheus',
    category: 'Cloud & Observability',
    role: 'Metrics Collection',
    usage: 'Time-series telemetry scraping for API latency, container health, and resource limits.',
  },
  {
    id: 'grafana',
    name: 'Grafana',
    category: 'Cloud & Observability',
    role: 'Observability Dashboards',
    usage: 'Operational dashboards and alerting rules across infrastructure and AI pipelines.',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'Data',
    role: 'Relational Persistence',
    usage: 'Normalized schemas, migrations, indexing, and reliable transactional storage.',
  },
  {
    id: 'redis',
    name: 'Redis',
    category: 'Data',
    role: 'Cache & Queues',
    usage: 'Low-latency response caching, rate limiting, and asynchronous job coordination.',
  },
  {
    id: 'vectordb',
    name: 'Vector Databases',
    category: 'Data',
    role: 'Semantic Retrieval',
    usage: 'Document chunking, embedding storage, and similarity search powering RAG systems.',
  },
];

// Balanced 3-column splits for opposite-direction vertical rails
export const RAIL_COLUMNS: [TechItem[], TechItem[], TechItem[]] = [
  [
    TECHNOLOGIES[0],  // NVIDIA
    TECHNOLOGIES[2],  // OpenAI
    TECHNOLOGIES[4],  // Ollama
    TECHNOLOGIES[6],  // Docker
    TECHNOLOGIES[8],  // Linux
    TECHNOLOGIES[10], // n8n
    TECHNOLOGIES[17], // PostgreSQL
  ],
  [
    TECHNOLOGIES[1],  // Hugging Face
    TECHNOLOGIES[3],  // Anthropic
    TECHNOLOGIES[7],  // Kubernetes
    TECHNOLOGIES[9],  // Terraform
    TECHNOLOGIES[12], // GitHub Actions
    TECHNOLOGIES[15], // Prometheus
    TECHNOLOGIES[18], // Redis
  ],
  [
    TECHNOLOGIES[5],  // AMD
    TECHNOLOGIES[11], // REST & Webhooks
    TECHNOLOGIES[13], // AWS
    TECHNOLOGIES[14], // Cloudflare
    TECHNOLOGIES[16], // Grafana
    TECHNOLOGIES[19], // Vector Databases
  ],
];
