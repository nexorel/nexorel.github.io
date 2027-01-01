export type SchematicId =
  | 'ai-engineering'
  | 'ai-agents'
  | 'business-automation'
  | 'llm-integration'
  | 'software-engineering'
  | 'cloud-devops'
  | 'ai-infrastructure'
  | 'api-integration';

export interface CapabilityItem {
  id: SchematicId;
  code: string;
  title: string;
  shortLabel: string;
  contactValue: string;
  description: string;
  problemSolved: string;
  deliverables: string[];
  stack: string[];
  ctaLabel: string;
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'ai-engineering',
    code: 'CAP-01',
    title: 'AI Engineering',
    shortLabel: 'AI Engineering',
    contactValue: 'AI Solutions & AI Agents',
    description:
      'Production-oriented AI systems engineered with strict input/output contracts, evaluation loops, and deterministic fallback paths.',
    problemSolved:
      'Organizations need intelligence embedded into real workflows—not fragile chat prototypes that fail under unpredictable inputs.',
    deliverables: [
      'Model evaluation & architecture selection',
      'Structured output validation & guardrails',
      'AI-powered internal tools & dashboards',
      'Latency, cost & accuracy observability',
    ],
    stack: ['Python', 'TypeScript', 'OpenAI', 'Anthropic', 'JSON Schema'],
    ctaLabel: 'Discuss AI Engineering',
  },
  {
    id: 'ai-agents',
    code: 'CAP-02',
    title: 'AI Agents',
    shortLabel: 'AI Agents',
    contactValue: 'AI Solutions & AI Agents',
    description:
      'Autonomous and human-in-the-loop AI agents that plan steps, invoke business APIs, query internal knowledge, and report actions.',
    problemSolved:
      'Teams waste hours coordinating repetitive multi-step tasks across inboxes, spreadsheets, ticketing systems, and internal tools.',
    deliverables: [
      'Custom tool-calling agent architectures',
      'Intelligent business assistants with role controls',
      'Human-in-the-loop approval checkpoints',
      'Execution logging, retries & audit trails',
    ],
    stack: ['Tool Calling', 'n8n', 'LangChain Concepts', 'REST APIs', 'PostgreSQL'],
    ctaLabel: 'Design an AI Agent',
  },
  {
    id: 'business-automation',
    code: 'CAP-03',
    title: 'Business Automation',
    shortLabel: 'Automation',
    contactValue: 'Business Process Automation',
    description:
      'End-to-end process orchestration connecting CRMs, ERPs, documents, webhooks, and notifications via n8n and custom services.',
    problemSolved:
      'Manual copy-pasting between disconnected software creates delays, silent data drift, and operational bottlenecks.',
    deliverables: [
      'n8n workflow design & self-hosted deployment',
      'Intelligent PDF & document extraction pipelines',
      'Cross-system event synchronization',
      'Automated error alerting & dead-letter recovery',
    ],
    stack: ['n8n', 'Webhooks', 'Python', 'PDF Parsing', 'Redis'],
    ctaLabel: 'Automate a Process',
  },
  {
    id: 'llm-integration',
    code: 'CAP-04',
    title: 'LLM Integration',
    shortLabel: 'LLM & RAG',
    contactValue: 'LLM Integration & RAG',
    description:
      'Context-grounded LLM integrations using OpenAI, Anthropic, or local open-weights models via Ollama paired with RAG and vector stores.',
    problemSolved:
      'Out-of-the-box models lack private company context, hallucinate details, or raise data-privacy concerns when deployed carelessly.',
    deliverables: [
      'OpenAI, Anthropic & open-source LLM integration',
      'Local / self-hosted Ollama deployment planning',
      'RAG pipelines with chunking & citation retrieval',
      'Vector database schema & access-control filtering',
    ],
    stack: ['OpenAI', 'Anthropic', 'Ollama', 'Hugging Face', 'Vector DB'],
    ctaLabel: 'Plan Your LLM Stack',
  },
  {
    id: 'software-engineering',
    code: 'CAP-05',
    title: 'Software Engineering',
    shortLabel: 'Software Eng.',
    contactValue: 'Custom Software Engineering',
    description:
      'Custom web applications, internal platforms, and backend systems built with clean architecture, strict typing, and long-term maintainability.',
    problemSolved:
      'Off-the-shelf SaaS tools force awkward workarounds once a business develops unique operations or integration requirements.',
    deliverables: [
      'Custom business applications & internal platforms',
      'Full-stack React, TypeScript & API backends',
      'Relational database design & migrations',
      'Automated testing & clean modular architecture',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Spring Boot', 'PostgreSQL'],
    ctaLabel: 'Scope Custom Software',
  },
  {
    id: 'cloud-devops',
    code: 'CAP-06',
    title: 'Cloud & DevOps',
    shortLabel: 'Cloud & DevOps',
    contactValue: 'Cloud Infrastructure & DevOps',
    description:
      'Containerized infrastructure, declarative IaC, automated CI/CD pipelines, hardened Linux environments, and production observability.',
    problemSolved:
      'Manual deployments and unmonitored servers lead to downtime, drift between environments, and avoidable security exposure.',
    deliverables: [
      'Docker & Kubernetes deployment architectures',
      'GitHub Actions CI/CD automation pipelines',
      'Terraform Infrastructure as Code & AWS VPC setup',
      'Linux CIS hardening, Prometheus & Grafana telemetry',
    ],
    stack: ['Docker', 'Kubernetes', 'Terraform', 'AWS', 'Linux'],
    ctaLabel: 'Strengthen Infrastructure',
  },
  {
    id: 'ai-infrastructure',
    code: 'CAP-07',
    title: 'AI Infrastructure',
    shortLabel: 'AI Infra',
    contactValue: 'AI Infrastructure & Computing',
    description:
      'Architecture and engineering for AI model serving, inference pipelines, cloud GPU workload planning, and distributed compute concepts.',
    problemSolved:
      'Moving AI beyond a single API script requires thoughtful serving patterns, queueing, resource sizing, and throughput control.',
    deliverables: [
      'Cloud AI deployment & inference architecture',
      'Model serving patterns & container packaging',
      'Queueing, caching & latency engineering',
      'GPU compute sizing & cost-architecture guidance',
    ],
    stack: ['Cloud GPUs', 'Ollama', 'Docker', 'Kubernetes', 'Observability'],
    ctaLabel: 'Explore AI Infrastructure',
  },
  {
    id: 'api-integration',
    code: 'CAP-08',
    title: 'API & System Integration',
    shortLabel: 'API Integration',
    contactValue: 'API Development & System Integration',
    description:
      'Hardened REST APIs, backend middleware, database modeling, and reliable connectors that unify fragmented enterprise software.',
    problemSolved:
      'Critical business data lives trapped inside isolated platforms with inconsistent auth, schemas, and error handling.',
    deliverables: [
      'REST API design with OpenAPI documentation',
      'JWT / OAuth authentication & RBAC enforcement',
      'Third-party SaaS & ERP integration adapters',
      'Rate limiting, retries & idempotent webhooks',
    ],
    stack: ['REST / OpenAPI', 'Node.js', 'Spring Boot', 'PostgreSQL', 'Redis'],
    ctaLabel: 'Connect Your Systems',
  },
];
