export interface WorkflowStage {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  system: string;
  description: string;
  protocol: string;
  payload: string;
}

export interface WorkflowScenario {
  id: string;
  label: string;
  summary: string;
  stages: WorkflowStage[];
}

export const WORKFLOW_SCENARIOS: WorkflowScenario[] = [
  {
    id: 'document-intake',
    label: 'Document Intelligence & Intake',
    summary: 'Automated parsing, schema extraction, validation, and database persistence for incoming business documents.',
    stages: [
      {
        id: 'request',
        index: '01',
        title: 'Business Request',
        shortTitle: 'Request',
        system: 'Email / Webhook Portal',
        description: 'Incoming vendor invoice or application PDF arrives via authenticated upload endpoint or watched inbox trigger.',
        protocol: 'HTTPS POST · multipart/form-data',
        payload: `{
  "event": "document.received",
  "source": "portal_upload",
  "mime_type": "application/pdf",
  "checksum": "sha256:9f2c...e14a",
  "requires_review": true
}`,
      },
      {
        id: 'agent',
        index: '02',
        title: 'AI Agent',
        shortTitle: 'AI Agent',
        system: 'Orchestrator (n8n / Worker)',
        description: 'Agent inspects document metadata, selects the right extraction rubric, and manages retry and human-review routing.',
        protocol: 'INTERNAL · Task Queue',
        payload: `{
  "agent": "intake_router_v1",
  "plan": [
    "extract_pdf_text",
    "classify_document_type",
    "validate_json_schema",
    "route_to_erp_or_review"
  ]
}`,
      },
      {
        id: 'llm',
        index: '03',
        title: 'LLM',
        shortTitle: 'LLM',
        system: 'OpenAI / Anthropic / Ollama',
        description: 'Language model extracts structured fields grounded strictly in extracted document text and returns schema-constrained JSON.',
        protocol: 'HTTPS · JSON Schema Mode',
        payload: `{
  "doc_type": "supplier_invoice",
  "confidence": 0.94,
  "fields": {
    "reference": "INV-2026-0412",
    "currency": "EUR",
    "line_items_count": 4
  }
}`,
      },
      {
        id: 'api',
        index: '04',
        title: 'API Integration',
        shortTitle: 'API Layer',
        system: 'Typed Validation Gateway',
        description: 'Backend middleware validates schema integrity, checks duplicate references, and prepares idempotent downstream calls.',
        protocol: 'REST · Idempotency-Key',
        payload: `{
  "validation": "passed",
  "duplicate_check": "clear",
  "schema_version": "invoice.v2",
  "target_service": "finance_adapter"
}`,
      },
      {
        id: 'database',
        index: '05',
        title: 'Database',
        shortTitle: 'Database',
        system: 'PostgreSQL + Vector Store',
        description: 'Structured record is persisted transactionally in PostgreSQL while normalized text chunks are indexed for future search.',
        protocol: 'TLS · Parameterized SQL',
        payload: `{
  "table": "intake_records",
  "status": "pending_approval",
  "vector_indexed": true,
  "retention_policy": "standard"
}`,
      },
      {
        id: 'action',
        index: '06',
        title: 'Business Action',
        shortTitle: 'Action',
        system: 'Approval Queue / Notification',
        description: 'Low-risk items sync downstream automatically; flagged or high-value items notify operations teams for one-click approval.',
        protocol: 'Webhook · Slack / Email',
        payload: `{
  "action": "notify_approver",
  "channel": "ops-intake",
  "summary": "Parsed invoice ready for sign-off",
  "human_override": true
}`,
      },
      {
        id: 'monitoring',
        index: '07',
        title: 'Monitoring & Results',
        shortTitle: 'Monitoring',
        system: 'Prometheus / Grafana Logs',
        description: 'Every stage emits structured telemetry—tracking extraction errors, retry counts, latency budgets, and human edits.',
        protocol: 'OpenTelemetry · Structured JSON',
        payload: `{
  "trace_id": "tr_8a4b21",
  "pipeline_status": "completed",
  "stages_ok": 6,
  "retries": 0,
  "audit_logged": true
}`,
      },
    ],
  },
  {
    id: 'ops-triage',
    label: 'Operations Triage & CRM Sync',
    summary: 'Classify incoming customer requests, retrieve knowledge-base context, draft responses, and sync CRM tickets automatically.',
    stages: [
      {
        id: 'request',
        index: '01',
        title: 'Business Request',
        shortTitle: 'Request',
        system: 'Support Inbox / Form API',
        description: 'A customer or lead submits a technical inquiry describing an integration issue or project requirement.',
        protocol: 'Webhook · Signed HMAC',
        payload: `{
  "event": "ticket.created",
  "channel": "web_contact",
  "language": "en",
  "priority_hint": "unspecified"
}`,
      },
      {
        id: 'agent',
        index: '02',
        title: 'AI Agent',
        shortTitle: 'AI Agent',
        system: 'Triage Agent Service',
        description: 'Determines intent, extracts entities, queries internal documentation via RAG, and chooses the appropriate escalation path.',
        protocol: 'INTERNAL · Tool Dispatch',
        payload: `{
  "agent": "ops_triage_v1",
  "tools_invoked": [
    "search_kb_vectors",
    "lookup_crm_account"
  ]
}`,
      },
      {
        id: 'llm',
        index: '03',
        title: 'LLM',
        shortTitle: 'LLM',
        system: 'RAG-Grounded Inference',
        description: 'Generates concise category tags, extracts technical requirements, and drafts a cited response for staff review.',
        protocol: 'HTTPS · Streaming / JSON',
        payload: `{
  "category": "api_integration",
  "urgency": "normal",
  "citations": ["docs/webhooks-v2.md"],
  "draft_ready": true
}`,
      },
      {
        id: 'api',
        index: '04',
        title: 'API Integration',
        shortTitle: 'API Layer',
        system: 'CRM & Ticketing Connector',
        description: 'Transforms classified output into the target CRM’s API contract with rate-limit backoff and error handling.',
        protocol: 'REST · OAuth 2.0 Bearer',
        payload: `{
  "crm_action": "upsert_ticket",
  "owner_queue": "engineering-ops",
  "tags": ["api", "integration", "triage"]
}`,
      },
      {
        id: 'database',
        index: '05',
        title: 'Database',
        shortTitle: 'Database',
        system: 'PostgreSQL + Redis Cache',
        description: 'Stores ticket correlation IDs, retrieval citations, and deduplication keys so repeated events never double-post.',
        protocol: 'TCP/TLS · Connection Pool',
        payload: `{
  "record_id": "tkt_ref_9021",
  "idempotency_ttl_s": 86400,
  "state": "synced"
}`,
      },
      {
        id: 'action',
        index: '06',
        title: 'Business Action',
        shortTitle: 'Action',
        system: 'Team Workspace Dispatch',
        description: 'Routes the enriched ticket and suggested reply to the right engineer, avoiding manual back-and-forth classification.',
        protocol: 'HTTPS · Internal Webhook',
        payload: `{
  "assigned_team": "solutions_eng",
  "auto_ack_sent": false,
  "review_required": true
}`,
      },
      {
        id: 'monitoring',
        index: '07',
        title: 'Monitoring & Results',
        shortTitle: 'Monitoring',
        system: 'Audit & Quality Metrics',
        description: 'Tracks classification agreement against human overrides to continually refine prompts and retrieval quality.',
        protocol: 'Metrics · Structured Logs',
        payload: `{
  "trace_id": "tr_41d0f9",
  "crm_synced": true,
  "human_feedback": "pending",
  "alerts": 0
}`,
      },
    ],
  },
  {
    id: 'automated-reporting',
    label: 'Automated Reporting & Alerts',
    summary: 'Scheduled operational synthesis pulling live metrics from SQL/APIs into structured executive briefings and anomaly alerts.',
    stages: [
      {
        id: 'request',
        index: '01',
        title: 'Business Request',
        shortTitle: 'Request',
        system: 'Cron / Threshold Trigger',
        description: 'Scheduled daily workflow or metric anomaly threshold initiates an automated engineering and operations digest.',
        protocol: 'Cron · 07:00 UTC',
        payload: `{
  "trigger": "schedule.daily_digest",
  "window": "last_24h",
  "scope": ["api_health", "orders", "jobs"]
}`,
      },
      {
        id: 'agent',
        index: '02',
        title: 'AI Agent',
        shortTitle: 'AI Agent',
        system: 'Reporting Coordinator',
        description: 'Collects deterministic SQL aggregates and system health stats first—never asking the LLM to invent numbers.',
        protocol: 'INTERNAL · DAG Execution',
        payload: `{
  "agent": "digest_coordinator",
  "deterministic_queries": 3,
  "anomalies_flagged": 1
}`,
      },
      {
        id: 'llm',
        index: '03',
        title: 'LLM',
        shortTitle: 'LLM',
        system: 'Summary Synthesis Engine',
        description: 'Translates pre-computed metrics and log excerpts into a concise, plain-language briefing referencing exact figures.',
        protocol: 'HTTPS · Grounded Context',
        payload: `{
  "mode": "summarize_verified_json",
  "invented_metrics": "disallowed",
  "sections": ["status", "changes", "next"]
}`,
      },
      {
        id: 'api',
        index: '04',
        title: 'API Integration',
        shortTitle: 'API Layer',
        system: 'BI & Alert Connectors',
        description: 'Fetches upstream service metrics from Prometheus/REST APIs and formats output for email, chat, or wiki sinks.',
        protocol: 'REST · API Key Vault',
        payload: `{
  "sources": ["prometheus", "app_db_ro"],
  "output_format": "markdown_digest"
}`,
      },
      {
        id: 'database',
        index: '05',
        title: 'Database',
        shortTitle: 'Database',
        system: 'Read-Only Analytics Replica',
        description: 'Executes read-only queries against replica snapshots and archives the generated report for historical comparison.',
        protocol: 'TLS · Read-Only Role',
        payload: `{
  "db_role": "reporting_ro",
  "archived_table": "ops_digests",
  "row_checksum": "verified"
}`,
      },
      {
        id: 'action',
        index: '06',
        title: 'Business Action',
        shortTitle: 'Action',
        system: 'Email / Ops Channel',
        description: 'Delivers the morning summary to leadership and dispatches high-priority alerts when defined service thresholds trip.',
        protocol: 'SMTP / Webhook',
        payload: `{
  "recipients": "ops_distribution",
  "priority": "normal",
  "drilldown_links_included": true
}`,
      },
      {
        id: 'monitoring',
        index: '07',
        title: 'Monitoring & Results',
        shortTitle: 'Monitoring',
        system: 'Pipeline Observability',
        description: 'Confirms scheduled delivery, verifies zero failed data connectors, and logs token usage per run.',
        protocol: 'Prometheus Counter',
        payload: `{
  "job_status": "succeeded",
  "connectors_ok": "3/3",
  "delivery_confirmed": true
}`,
      },
    ],
  },
];
