import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { COMPANY } from '../data/company';

export const PrivacyPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Privacy Policy — AI Solutions';
  }, []);

  return (
    <section className="pt-[124px] pb-24 bg-[#0A1128] min-h-[75vh]">
      <div className="container-arch max-w-3xl space-y-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-[#2F80ED]" />
          <span>Back to Home</span>
        </Link>

        <div className="space-y-3">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#7AB3FF]">
            Legal / Privacy
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-white">
            Privacy Policy
          </h1>
          <p className="text-xs font-mono text-slate-400">
            Last updated: January 1, 2027
          </p>
        </div>

        <div className="space-y-7 text-sm sm:text-[15px] text-slate-300 leading-relaxed border-t border-white/10 pt-8">
          <section className="space-y-2">
            <h2 className="font-display font-semibold text-xl text-white">
              1. Minimal Data Collection
            </h2>
            <p>
              This website is hosted as a static site without third-party advertising
              pixels, analytics trackers, or profiling cookies. We do not sell, rent,
              or share visitor browsing data.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-semibold text-xl text-white">
              2. Contact Form Behavior
            </h2>
            <p>
              When no backend submission endpoint (<code className="font-mono text-xs text-[#7AB3FF]">VITE_CONTACT_ENDPOINT</code>)
              is configured, information typed into the contact form stays exclusively in
              your browser to validate and prepare an email draft. Nothing is silently
              transmitted or stored on a server.
            </p>
            <p>
              If you send us an email directly at{' '}
              <a
                href={`mailto:${COMPANY.email}`}
                className="text-[#7AB3FF] hover:text-white underline"
              >
                {COMPANY.email}
              </a>
              , we use your contact details solely to evaluate and reply to your inquiry.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-semibold text-xl text-white">
              3. External Links & Fonts
            </h2>
            <p>
              This site loads typography from Google Fonts and links to public code
              repositories on GitHub. Those external services process standard HTTP
              request metadata according to their own privacy policies.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-semibold text-xl text-white">
              4. Contact
            </h2>
            <p>
              For privacy questions or requests to delete correspondence, email{' '}
              <a
                href={`mailto:${COMPANY.email}`}
                className="text-[#7AB3FF] hover:text-white underline"
              >
                {COMPANY.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
};
