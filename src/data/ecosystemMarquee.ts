export type EcosystemCategory =
  | 'All'
  | 'Artificial Intelligence'
  | 'Cloud & Infrastructure'
  | 'Development & Programming'
  | 'Automation & DevOps';

export type EcosystemLogoId =
  | 'openai'
  | 'google-gemini'
  | 'anthropic'
  | 'nvidia'
  | 'huggingface'
  | 'ollama'
  | 'langchain'
  | 'llamaindex'
  | 'pytorch'
  | 'tensorflow'
  | 'aws'
  | 'azure'
  | 'google-cloud'
  | 'cloudflare'
  | 'docker'
  | 'kubernetes'
  | 'nvidia-cuda'
  | 'linux'
  | 'terraform'
  | 'ansible'
  | 'amd'
  | 'python'
  | 'javascript'
  | 'typescript'
  | 'react'
  | 'nextjs'
  | 'nodejs'
  | 'go'
  | 'rust'
  | 'postgresql'
  | 'redis'
  | 'n8n'
  | 'github-actions'
  | 'gitlab'
  | 'prometheus'
  | 'grafana'
  | 'hashicorp';

export interface EcosystemItem {
  id: EcosystemLogoId;
  name: string;
  category: Exclude<EcosystemCategory, 'All'>;
}

export const ECOSYSTEM_CATEGORIES: EcosystemCategory[] = [
  'All',
  'Artificial Intelligence',
  'Cloud & Infrastructure',
  'Development & Programming',
  'Automation & DevOps',
];

/**
 * Balanced Row 1 (18 technologies): Artificial Intelligence & Cloud Infrastructure
 */
export const ECOSYSTEM_ROW_1: EcosystemItem[] = [
  { id: 'openai', name: 'OpenAI', category: 'Artificial Intelligence' },
  { id: 'google-gemini', name: 'Google Gemini', category: 'Artificial Intelligence' },
  { id: 'anthropic', name: 'Anthropic', category: 'Artificial Intelligence' },
  { id: 'nvidia', name: 'NVIDIA', category: 'Artificial Intelligence' },
  { id: 'huggingface', name: 'Hugging Face', category: 'Artificial Intelligence' },
  { id: 'ollama', name: 'Ollama', category: 'Artificial Intelligence' },
  { id: 'langchain', name: 'LangChain', category: 'Artificial Intelligence' },
  { id: 'llamaindex', name: 'LlamaIndex', category: 'Artificial Intelligence' },
  { id: 'pytorch', name: 'PyTorch', category: 'Artificial Intelligence' },
  { id: 'tensorflow', name: 'TensorFlow', category: 'Artificial Intelligence' },
  { id: 'aws', name: 'AWS', category: 'Cloud & Infrastructure' },
  { id: 'azure', name: 'Microsoft Azure', category: 'Cloud & Infrastructure' },
  { id: 'google-cloud', name: 'Google Cloud', category: 'Cloud & Infrastructure' },
  { id: 'cloudflare', name: 'Cloudflare', category: 'Cloud & Infrastructure' },
  { id: 'docker', name: 'Docker', category: 'Cloud & Infrastructure' },
  { id: 'kubernetes', name: 'Kubernetes', category: 'Cloud & Infrastructure' },
  { id: 'nvidia-cuda', name: 'NVIDIA CUDA', category: 'Cloud & Infrastructure' },
  { id: 'linux', name: 'Linux', category: 'Cloud & Infrastructure' },
];

/**
 * Balanced Row 2 (19 technologies): Infrastructure, Development & Automation/DevOps
 */
export const ECOSYSTEM_ROW_2: EcosystemItem[] = [
  { id: 'terraform', name: 'Terraform', category: 'Cloud & Infrastructure' },
  { id: 'ansible', name: 'Ansible', category: 'Cloud & Infrastructure' },
  { id: 'amd', name: 'AMD', category: 'Cloud & Infrastructure' },
  { id: 'python', name: 'Python', category: 'Development & Programming' },
  { id: 'javascript', name: 'JavaScript', category: 'Development & Programming' },
  { id: 'typescript', name: 'TypeScript', category: 'Development & Programming' },
  { id: 'react', name: 'React', category: 'Development & Programming' },
  { id: 'nextjs', name: 'Next.js', category: 'Development & Programming' },
  { id: 'nodejs', name: 'Node.js', category: 'Development & Programming' },
  { id: 'go', name: 'Go', category: 'Development & Programming' },
  { id: 'rust', name: 'Rust', category: 'Development & Programming' },
  { id: 'postgresql', name: 'PostgreSQL', category: 'Development & Programming' },
  { id: 'redis', name: 'Redis', category: 'Development & Programming' },
  { id: 'n8n', name: 'n8n', category: 'Automation & DevOps' },
  { id: 'github-actions', name: 'GitHub Actions', category: 'Automation & DevOps' },
  { id: 'gitlab', name: 'GitLab', category: 'Automation & DevOps' },
  { id: 'prometheus', name: 'Prometheus', category: 'Automation & DevOps' },
  { id: 'grafana', name: 'Grafana', category: 'Automation & DevOps' },
  { id: 'hashicorp', name: 'HashiCorp', category: 'Automation & DevOps' },
];
