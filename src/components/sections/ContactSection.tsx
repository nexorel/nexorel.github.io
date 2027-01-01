import React, { useEffect, useState } from 'react';
import {
  Mail,
  Send,
  Copy,
  Check,
  AlertCircle,
  CheckCircle2,
  Info,
  MapPin,
  Github,
} from 'lucide-react';
import { COMPANY } from '../../data/company';

interface ContactSectionProps {
  preselectedService?: string;
}

const SERVICE_OPTIONS = [
  'AI Solutions & AI Agents',
  'Business Process Automation',
  'LLM Integration & RAG',
  'API Development & System Integration',
  'Custom Software Engineering',
  'Cloud Infrastructure & DevOps',
  'AI Infrastructure & Computing',
  'AI Consulting & Implementation',
];

type SubmitState = 'idle' | 'submitting' | 'sent_live' | 'activation_needed' | 'error';

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedService,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [description, setDescription] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [submitMessage, setSubmitMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const formattedBrief = `AI Solutions — Project Inquiry
Name: ${name.trim()}
Work Email: ${email.trim()}
Company: ${company.trim() || 'Not specified'}
Service of Interest: ${service}

Project Description:
${description.trim()}`;

  const mailtoUrl = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `[AI Solutions] ${service} — ${name.trim() || 'Project Inquiry'}`,
  )}&body=${encodeURIComponent(formattedBrief)}`;

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!email.trim()) {
      next.email = 'Please enter your work email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!description.trim()) {
      next.description = 'Please describe your project or engineering problem.';
    } else if (description.trim().length < 15) {
      next.description = 'Please share at least 15 characters so we can respond meaningfully.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim()) return; // Silent bot trap
    if (!validate()) return;

    setSubmitState('submitting');
    setSubmitMessage('');

    try {
      const res = await fetch(COMPANY.contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim() || 'Not specified',
          service,
          message: description.trim(),
          _subject: `[AI Solutions] ${service} — ${name.trim()}`,
          _template: 'table',
          _captcha: 'false',
          _honey: honeypot,
        }),
      });

      const data = await res.json().catch(() => null) as {
        success?: boolean | string;
        message?: string;
      } | null;

      const isExplicitFailure =
        data?.success === false || data?.success === 'false';

      if (res.ok && !isExplicitFailure) {
        setSubmitState('sent_live');
        setSubmitMessage(
          'Thank you — your project inquiry has been delivered to our team. We’ll review your details and follow up shortly.',
        );
        return;
      }

      if (
        isExplicitFailure &&
        typeof data?.message === 'string' &&
        /activat/i.test(data.message)
      ) {
        setSubmitState('activation_needed');
        setSubmitMessage(
          `One-time form activation has been sent to ${COMPANY.email}. Once confirmed, future inquiries will deliver automatically. Meanwhile, you can send this brief directly via email or copy it below.`,
        );
        return;
      }

      throw new Error(data?.message || `HTTP ${res.status}`);
    } catch {
      setSubmitState('error');
      setSubmitMessage(
        'We couldn’t submit the form right now. Please try again, or send your brief directly via email below.',
      );
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-[#060B1A] bg-grid-blueprint"
    >
      <div className="container-arch">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left column */}
          <div className="lg:col-span-5 space-y-6">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7AB3FF]">
              10 / Let’s Build
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-white leading-[1.1]">
              Have a Problem Worth Engineering?
            </h2>
            <p className="text-slate-300 leading-relaxed text-[15px]">
              Let’s explore how AI, automation, and software engineering can improve your
              business. Share your operational challenge and we’ll respond with a
              practical technical perspective.
            </p>

            <div className="rounded-xl border border-white/12 bg-[#0A1128] p-5 sm:p-6 space-y-5">
              {/* Founder & Lead Engineer accountability header */}
              <div className="flex items-start gap-4 pb-5 border-b border-white/10">
                <img
                  src="/brand/founder-portrait.webp"
                  alt="Ghaith Soltani, Founder & Lead AI Engineer at AI Solutions"
                  width="96"
                  height="112"
                  decoding="async"
                  className="w-20 h-24 sm:w-24 sm:h-28 rounded-xl object-cover object-top border border-[#2F80ED]/45 bg-[#060B1A] shrink-0"
                />
                <div className="min-w-0 space-y-1.5">
                  <div className="font-display font-bold text-lg text-white leading-tight">
                    Ghaith Soltani
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#7AB3FF]">
                    Founder &amp; Lead AI Engineer
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed pt-1">
                    You work directly with the engineer architecting and building your
                    system—no middlemen or sales handoffs.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#2F80ED] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                      Direct Email
                    </div>
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="text-sm sm:text-base font-medium text-white hover:text-[#7AB3FF] transition-colors break-all"
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#2F80ED] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                      Base &amp; Markets
                    </div>
                    <div className="text-sm text-slate-200">
                      {COMPANY.location} · Serving Tunisia, Europe, US, Canada &amp; global teams
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Github className="w-4 h-4 text-[#2F80ED] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                      Verified Engineering Profile
                    </div>
                    <a
                      href={COMPANY.githubPrimary}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-slate-200 hover:text-[#7AB3FF] transition-colors"
                    >
                      github.com/ghaithsoltani
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-xs text-slate-400 leading-relaxed">
              <Info className="w-4 h-4 text-[#2F80ED] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Your details are used solely to review and reply to your inquiry.
              </span>
            </div>
          </div>

          {/* Right column: Contact form */}
          <div className="lg:col-span-7 rounded-xl border border-white/12 bg-[#0A1128] p-6 sm:p-8">
            {submitState === 'sent_live' ? (
              <div className="space-y-4 py-8 text-center">
                <div className="w-12 h-12 rounded-full bg-[#2F80ED]/15 border border-[#2F80ED]/40 text-[#7AB3FF] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-2xl text-white">
                  Inquiry Sent
                </h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto">
                  {submitMessage}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitState('idle');
                    setName('');
                    setEmail('');
                    setCompany('');
                    setDescription('');
                  }}
                  className="mt-2 inline-flex items-center justify-center h-10 px-4 rounded-md border border-white/15 bg-[#0F1836] text-white text-sm font-medium hover:border-[#2F80ED] cursor-pointer"
                >
                  Prepare Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot anti-bot field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website_hp">Leave empty</label>
                  <input
                    id="website_hp"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-[0.12em] text-slate-300 mb-2"
                    >
                      Name <span className="text-[#7AB3FF]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="name"
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className="w-full h-11 px-3.5 rounded-md bg-[#060B1A] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:border-[#2F80ED]"
                      required
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-[0.12em] text-slate-300 mb-2"
                    >
                      Work Email <span className="text-[#7AB3FF]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="email"
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className="w-full h-11 px-3.5 rounded-md bg-[#060B1A] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:border-[#2F80ED]"
                      required
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-mono uppercase tracking-[0.12em] text-slate-300 mb-2"
                    >
                      Company <span className="text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      autoComplete="organization"
                      placeholder="Company name"
                      className="w-full h-11 px-3.5 rounded-md bg-[#060B1A] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:border-[#2F80ED]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-mono uppercase tracking-[0.12em] text-slate-300 mb-2"
                    >
                      Service of Interest
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-md bg-[#060B1A] border border-white/15 text-sm text-white focus:border-[#2F80ED]"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#0A1128]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-description"
                    className="block text-xs font-mono uppercase tracking-[0.12em] text-slate-300 mb-2"
                  >
                    Project Description <span className="text-[#7AB3FF]">*</span>
                  </label>
                  <textarea
                    id="contact-description"
                    rows={5}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the workflow, software system, AI integration, or infrastructure problem you want to solve."
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? 'contact-desc-error' : undefined}
                    className="w-full p-3.5 rounded-md bg-[#060B1A] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:border-[#2F80ED] resize-y"
                    required
                  />
                  {errors.description && (
                    <p
                      id="contact-desc-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.description}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="w-full inline-flex items-center justify-center gap-2 h-12 px-5 rounded-md bg-[#1D68CC] hover:bg-[#2471D9] disabled:opacity-70 text-white text-sm font-semibold border border-[#2F80ED]/70 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {submitState === 'submitting'
                      ? 'Sending Inquiry…'
                      : 'Send Project Inquiry'}
                  </span>
                </button>

                {/* Honest activation notice or error fallback */}
                {(submitState === 'activation_needed' || submitState === 'error') && (
                  <div
                    role="status"
                    className={`rounded-lg border p-4 space-y-3 ${
                      submitState === 'error'
                        ? 'bg-rose-950/30 border-rose-500/40'
                        : 'bg-[#0F1836] border-[#2F80ED]/45'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed">
                      <Info className="w-4 h-4 text-[#7AB3FF] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{submitMessage}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                      <a
                        href={mailtoUrl}
                        className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-md bg-[#1D68CC] hover:bg-[#2471D9] text-white text-xs font-semibold border border-[#2F80ED]/60 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Open in Email Client</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-md bg-[#0A1128] hover:bg-[#152147] text-white text-xs font-medium border border-white/15 transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <Check className="w-3.5 h-3.5 text-[#7AB3FF]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copied ? 'Brief Copied' : 'Copy Formatted Brief'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
