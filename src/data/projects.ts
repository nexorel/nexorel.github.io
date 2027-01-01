export type ProjectCategory =
  | 'All'
  | 'AI & LLM'
  | 'Backend & API'
  | 'Cloud & DevOps'
  | 'Security';

export interface ProjectItem {
  slug: string;
  title: string;
  repoName: string;
  category: Exclude<ProjectCategory, 'All'>;
  label: 'Engineering Repository' | 'Technical Demonstration';
  summary: string;
  overview: string;
  problem: string;
  architecture: string[];
  securityNotes: string[];
  technologies: string[];
  githubUrl: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & LLM',
  'Backend & API',
  'Cloud & DevOps',
  'Security',
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'spring-boot-rag-pipeline',
    title: 'Spring Boot RAG & LLM Pipeline',
    repoName: 'spring-boot-rag-pipeline',
    category: 'AI & LLM',
    label: 'Technical Demonstration',
    summary:
      'Retrieval-Augmented Generation backend connecting relational storage, vector embeddings, and LLM inference for context-grounded answers.',
    overview:
      'Demonstrates how enterprise backends ground LLM responses inside verified reference documents instead of relying on unverified parametric memory.',
    problem:
      'Generic LLM prompts hallucinate domain details and lack access to private operational documentation.',
    architecture: [
      'Spring Boot backend orchestrating ingestion, chunking, and prompt assembly',
      'PostgreSQL and Redis layers paired with vector similarity retrieval',
      'Dockerized local development stack for reproducible testing',
      'Modular REST API layer decoupling client apps from the underlying LLM provider',
    ],
    securityNotes: [
      'API credentials isolated in environment configuration rather than source code',
      'Context retrieval constrained to intended document collections',
      'Structured validation layer before passing outputs downstream',
    ],
    technologies: ['Java', 'Spring Boot', 'RAG', 'Vector DB', 'PostgreSQL', 'Redis', 'Docker'],
    githubUrl: 'https://github.com/ghaithsoltani/spring-boot-rag-pipeline',
  },
  {
    slug: 'resume-screener-with-llm',
    title: 'Resume Screener with LLM',
    repoName: 'Resume_Screener_with_LLM',
    category: 'AI & LLM',
    label: 'Technical Demonstration',
    summary:
      'Document processing workflow parsing batch PDF resumes against structured job requirements with explainable fit evaluations.',
    overview:
      'Shows practical NLP and document-intelligence automation applied to an operational HR screening bottleneck.',
    problem:
      'Manually reviewing large batches of inconsistent PDF layouts slows shortlisting and introduces inconsistent evaluation criteria.',
    architecture: [
      'Python PDF text extraction pipeline handling multi-document batches',
      'Structured comparison prompts pairing job descriptions with candidate text',
      'Explainable rationale output designed to assist human reviewers',
      'Streamlit interface for interactive testing and demonstration',
    ],
    securityNotes: [
      'Intended for human-in-the-loop review rather than fully autonomous hiring decisions',
      'No permanent third-party storage required for local batch processing',
    ],
    technologies: ['Python', 'LLM API', 'LangChain Concepts', 'PDF Processing', 'Streamlit'],
    githubUrl: 'https://github.com/ghaithsoltani/Resume_Screener_with_LLM',
  },
  {
    slug: 'scribe-ai',
    title: 'ScribeAI — Document & RAG SaaS Concept',
    repoName: 'ScribeAI',
    category: 'AI & LLM',
    label: 'Engineering Repository',
    summary:
      'Multi-tenant AI writing, document summarization, and document-chat architecture covering templates, usage tracking, and RAG flows.',
    overview:
      'Architectural blueprint and implementation exploring multi-tenant SaaS requirements for AI-assisted content and document workflows.',
    problem:
      'Teams working with long PDFs and recurring writing tasks need centralized templates, summarization, and document Q&A with usage visibility.',
    architecture: [
      'Document summarization and rewriting workflows with selectable tone and clarity',
      'RAG-based chat pattern anchored to uploaded user documents',
      'Template management and usage history modeling for multi-tenant separation',
    ],
    securityNotes: [
      'Logical separation between user workspaces and document contexts',
      'API key management designed to stay strictly server-side',
    ],
    technologies: ['AI SaaS', 'RAG', 'Summarization', 'API Architecture', 'Multi-Tenancy'],
    githubUrl: 'https://github.com/ghaithsoltani/ScribeAI',
  },
  {
    slug: 'secure-rest-api-platform',
    title: 'Secure REST API Platform',
    repoName: 'Secure-REST-API-Platform',
    category: 'Backend & API',
    label: 'Engineering Repository',
    summary:
      'Layered backend architecture implementing JWT + refresh token authentication, RBAC authorization, SQL/XSS hygiene, and PostgreSQL indexing.',
    overview:
      'Foundational backend engineering repository modeling security, normalization, and clean separation of concerns for business APIs.',
    problem:
      'Early business APIs frequently cut corners on auth rotation, role checks, input validation, and database indexing.',
    architecture: [
      'Clean layered architecture separating routes, controllers, services, and persistence',
      'JWT access/refresh token flows paired with OAuth 2.0 concepts and RBAC',
      'Normalized PostgreSQL schema design with explicit indexing strategy',
      'Load balancing concepts and automated test coverage structure',
    ],
    securityNotes: [
      'Explicit prevention patterns against SQL injection and XSS payloads',
      'Strict authorization checks enforced at service boundaries',
    ],
    technologies: ['REST API', 'JWT', 'OAuth 2.0', 'RBAC', 'PostgreSQL', 'Clean Architecture'],
    githubUrl: 'https://github.com/ghaithsoltani/Secure-REST-API-Platform',
  },
  {
    slug: 'k8s-microservices-task-app',
    title: 'Kubernetes Microservices Task App',
    repoName: 'k8s-microservices-task-app',
    category: 'Cloud & DevOps',
    label: 'Technical Demonstration',
    summary:
      'Containerized microservices platform deployed on Kubernetes with Node.js/Express APIs, React frontend, and ClusterIP service networking.',
    overview:
      'Demonstrates multi-service container orchestration, internal service discovery, and declarative Kubernetes manifests.',
    problem:
      'Operating multiple backend and frontend services manually creates brittle networking and inconsistent local-to-cluster behavior.',
    architecture: [
      'Separate Node.js/Express backend services and React frontend packaged in Docker',
      'Kubernetes Deployments and ClusterIP Services managing internal communication',
      'Declarative YAML manifests structured for repeatable cluster rollouts',
    ],
    securityNotes: [
      'Internal backend services scoped to cluster networking rather than exposed directly',
      'Environment configuration decoupled from container images',
    ],
    technologies: ['Kubernetes', 'Docker', 'Node.js', 'Express', 'React', 'ClusterIP'],
    githubUrl: 'https://github.com/ghaithsoltani/k8s-microservices-task-app',
  },
  {
    slug: 'terraform-aws-nginx-cluster',
    title: 'Terraform AWS Nginx Cluster',
    repoName: 'Terraform-AWS-Nginx-Cluster',
    category: 'Cloud & DevOps',
    label: 'Technical Demonstration',
    summary:
      'Declarative Terraform project provisioning a custom AWS VPC in eu-west-3 (Paris) running 3 Amazon Linux 2 EC2 nodes with Docker & Nginx.',
    overview:
      'Illustrates Infrastructure as Code discipline for reproducible cloud networking and multi-node containerized web infrastructure.',
    problem:
      'Manual console provisioning causes configuration drift, undocumented firewall rules, and fragile disaster recovery.',
    architecture: [
      'Custom VPC networking, subnets, routing, and security group definitions in HCL',
      'Three EC2 instances provisioned in eu-west-3 with automated Docker & Nginx setup',
      'Repeatable plan/apply/destroy lifecycle tracked in version control',
    ],
    securityNotes: [
      'Explicit security group ingress rules limiting exposed network ports',
      'No hardcoded cloud credentials committed to the repository',
    ],
    technologies: ['Terraform', 'AWS', 'VPC', 'EC2', 'Docker', 'Nginx', 'Linux'],
    githubUrl: 'https://github.com/ghaithsoltani/Terraform-AWS-Nginx-Cluster',
  },
  {
    slug: 'linux-server-audit-hardening-tool',
    title: 'Linux Server Audit & Hardening Tool',
    repoName: 'Linux-Server-Audit-Hardening-Tool',
    category: 'Security',
    label: 'Engineering Repository',
    summary:
      'Automated Linux auditing and hardening utility inspecting SSH posture, open ports, permissions, and firewall configuration.',
    overview:
      'Practical systems-engineering tooling designed to systematically check and tighten baseline server security on Linux hosts.',
    problem:
      'Default cloud VMs frequently ship with permissive SSH settings, unmonitored listeners, and missing firewall enforcement.',
    architecture: [
      'Automated inspection routines checking services, permissions, and network exposure',
      'Repeatable reporting highlighting configuration gaps against security baselines',
      'Designed for transparent operator review prior to applying system changes',
    ],
    securityNotes: [
      'Encourages key-only SSH authentication and least-privilege firewall rules',
      'Avoids blind third-party agent installation on production servers',
    ],
    technologies: ['Linux', 'Bash', 'Python', 'SSH Hardening', 'Firewall', 'DevSecOps'],
    githubUrl: 'https://github.com/ghaithsoltani/Linux-Server-Audit-Hardening-Tool',
  },
  {
    slug: 'github-action-ci-cd',
    title: 'GitHub Actions CI/CD Suite',
    repoName: 'Github_action_CI-CD',
    category: 'Cloud & DevOps',
    label: 'Engineering Repository',
    summary:
      'Modular CI/CD automation workflows covering automated builds, containerized jobs, environment gates, secrets hygiene, and permissions.',
    overview:
      'Part of a documented suite of GitHub Actions engineering repositories demonstrating automated delivery pipelines from commit to artifact.',
    problem:
      'Manual build and deployment steps introduce human error, skipped checks, and inconsistent release environments.',
    architecture: [
      'Event-driven workflow YAML definitions for push and pull request checks',
      'Job isolation with container execution, artifacts, and matrix patterns',
      'Least-privilege token permissions and encrypted secrets patterns',
    ],
    securityNotes: [
      'Demonstrates scoped workflow permissions to limit blast radius',
      'Secrets referenced exclusively through encrypted repository settings',
    ],
    technologies: ['GitHub Actions', 'YAML', 'Docker', 'CI/CD', 'Security'],
    githubUrl: 'https://github.com/ghaithsoltani/Github_action_CI-CD',
  },
];
