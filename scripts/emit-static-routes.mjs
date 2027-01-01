import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const indexHtml = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtml)) {
  throw new Error('dist/index.html not found. Run vite build before emit-static-routes.');
}

// Keep 404.html SPA fallback synchronized with built index.html
fs.copyFileSync(indexHtml, path.join(distDir, '404.html'));

// Emit static route entrypoints so GitHub Pages returns HTTP 200 on every sitemap route
const routes = [
  'privacy',
  'work/spring-boot-rag-pipeline',
  'work/resume-screener-with-llm',
  'work/scribe-ai',
  'work/secure-rest-api-platform',
  'work/k8s-microservices-task-app',
  'work/terraform-aws-nginx-cluster',
  'work/linux-server-audit-hardening-tool',
  'work/github-action-ci-cd',
];

for (const route of routes) {
  const dir = path.join(distDir, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(indexHtml, path.join(dir, 'index.html'));
}

console.log(`Emitted 404.html and ${routes.length} static route entrypoints in dist/.`);
