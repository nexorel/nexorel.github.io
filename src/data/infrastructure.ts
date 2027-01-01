export interface InfraTier {
  id: string;
  tier: string;
  title: string;
  subtitle: string;
  description: string;
  components: string[];
  protocols: string;
  considerations: string[];
}

export const INFRA_TIERS: InfraTier[] = [
  {
    id: 'applications',
    tier: 'LAYER 04',
    title: 'AI Applications & Agents',
    subtitle: 'Product Interfaces · Workflows · Guardrails',
    description:
      'User-facing business software, agent orchestrators, and automation workflows consuming models safely through strict API boundaries.',
    components: ['Web & Internal Apps', 'Agent Orchestrators', 'n8n Workflows', 'Schema Validation'],
    protocols: 'HTTPS · REST · SSE Streaming · Webhooks',
    considerations: [
      'Typed JSON output contracts prevent malformed downstream writes.',
      'Human-in-the-loop checkpoints gate sensitive business actions.',
      'Tenant-scoped permissions prevent cross-customer data leakage.',
    ],
  },
  {
    id: 'serving',
    tier: 'LAYER 03',
    title: 'Model Serving & Inference',
    subtitle: 'LLM APIs · Local Runtimes · RAG Retrieval',
    description:
      'The serving tier abstracts frontier model providers and self-hosted open-weights runtimes behind a unified interface with caching and fallback routing.',
    components: ['OpenAI / Anthropic APIs', 'Ollama Local Runtime', 'Embedding Pipelines', 'Vector Retrieval'],
    protocols: 'gRPC · OpenAI-Compatible HTTP · Vector Cosine Search',
    considerations: [
      'Provider abstraction avoids lock-in to a single model vendor.',
      'Semantic and exact caching trim repetitive inference latency and cost.',
      'Asynchronous ingestion keeps retrieval indexes fresh without blocking users.',
    ],
  },
  {
    id: 'orchestration',
    tier: 'LAYER 02',
    title: 'Orchestration & Containers',
    subtitle: 'Docker · Kubernetes · CI/CD · Observability',
    description:
      'Reproducible container packaging, declarative scheduling, rolling updates, and continuous telemetry across every service in the stack.',
    components: ['Docker Multi-Stage', 'Kubernetes Clusters', 'GitHub Actions CI/CD', 'Prometheus & Grafana'],
    protocols: 'OCI Images · YAML Manifests · OpenTelemetry',
    considerations: [
      'Non-root containers, read-only filesystems, and secret injection by default.',
      'Readiness and liveness probes keep rolling deployments resilient.',
      'Structured logs and metrics catch regressions before end users do.',
    ],
  },
  {
    id: 'compute',
    tier: 'LAYER 01',
    title: 'Cloud & Accelerated Compute',
    subtitle: 'Linux · IaC · Networking · Cloud GPUs',
    description:
      'Foundational compute, networking, and security posture provisioned reproducibly on third-party cloud infrastructure—scaled to workload demands.',
    components: ['Linux (Hardened CIS)', 'Terraform IaC', 'AWS VPC & Edge TLS', 'Cloud GPU Planning'],
    protocols: 'SSH (Ed25519) · TLS 1.3 · Private VPC Subnets',
    considerations: [
      'AI Solutions architects on cloud providers—we do not claim to own physical GPU data centers.',
      'Compute right-sizing separates CPU orchestration from burst GPU inference.',
      'Firewall rules (UFW), Fail2ban, and private subnets minimize public attack surface.',
    ],
  },
];

export interface IntegrationNode {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  protocol: string;
  security: string;
  role: string;
}

export const INTEGRATION_CHAIN: IntegrationNode[] = [
  {
    id: 'frontend',
    step: '01',
    title: 'Frontend',
    subtitle: 'React · TypeScript UI',
    protocol: 'HTTPS / TLS 1.3',
    security: 'CSP headers · Strict client validation',
    role: 'Responsive interfaces, accessible forms, and real-time status views.',
  },
  {
    id: 'gateway',
    step: '02',
    title: 'API Gateway',
    subtitle: 'Routing · Rate Limits',
    protocol: 'REST / OpenAPI · JSON',
    security: 'JWT / OAuth 2.0 · Rate limiting · CORS',
    role: 'Central entry point handling auth verification, throttling, and request IDs.',
  },
  {
    id: 'backend',
    step: '03',
    title: 'Backend',
    subtitle: 'Node.js · Spring Boot · Python',
    protocol: 'Internal HTTP / Queues',
    security: 'RBAC · Parameterized queries · Input schemas',
    role: 'Core domain logic, background jobs, workflow rules, and error handling.',
  },
  {
    id: 'ai-services',
    step: '04',
    title: 'AI Services',
    subtitle: 'LLMs · RAG · Agents',
    protocol: 'Structured JSON / Streaming',
    security: 'Prompt boundaries · Output schema checks',
    role: 'Document parsing, semantic retrieval, classification, and tool-calling tasks.',
  },
  {
    id: 'database',
    step: '05',
    title: 'Database',
    subtitle: 'PostgreSQL · Redis · Vectors',
    protocol: 'TLS Pooled Connections',
    security: 'Least-privilege roles · Encrypted secrets',
    role: 'Durable transactional records, low-latency caching, and vector embeddings.',
  },
  {
    id: 'external',
    step: '06',
    title: 'External Systems',
    subtitle: 'CRM · ERP · n8n · Cloud',
    protocol: 'Webhooks · SaaS REST APIs',
    security: 'HMAC signatures · Retry backoff',
    role: 'Bidirectional integration connecting business software into one reliable flow.',
  },
];
