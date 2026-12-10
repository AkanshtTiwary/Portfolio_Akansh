import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Printer } from 'lucide-react';
import { CERTIFICATES, PROFILE, PROJECTS, SKILL_GROUPS, TIMELINE } from '../data/portfolio';

export function ResumePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main id="main-content" className="py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#9A9A9A] hover:text-[#C5F946]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 bg-[#C5F946] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#0C0C0C]"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Print / Save as PDF</span>
          </button>
        </div>

        {/* Clean Printable Resume Sheet */}
        <article className="border border-[#2A2A2A] bg-[#141414] p-6 sm:p-10 print:border-0 print:bg-white print:p-0 print:text-black">
          <header className="border-b border-[#2A2A2A] pb-5 print:border-gray-300">
            <h1 className="font-display text-3xl font-bold text-[#F1EFE7] print:text-black">
              {PROFILE.name}
            </h1>
            <p className="mt-1 font-mono text-xs text-[#C5F946] print:text-gray-700">
              {PROFILE.role} • {PROFILE.location}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-[#B5B5B5] print:text-gray-700">
              <span>Email: {PROFILE.email}</span>
              <span>GitHub: github.com/AkanshtTiwary</span>
              <span>LinkedIn: linkedin.com/in/akansh-tiwary2526</span>
            </div>
          </header>

          {/* Skills */}
          <section className="mt-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#C5F946] print:text-black print:font-bold">
              Technical Skills
            </h2>
            <div className="mt-3 space-y-1.5 text-sm text-[#D4D4D4] print:text-gray-800">
              {SKILL_GROUPS.map((g) => (
                <p key={g.id}>
                  <strong className="text-[#F1EFE7] print:text-black">{g.category}:</strong>{' '}
                  {g.items.join(', ')}
                </p>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mt-7">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#C5F946] print:text-black print:font-bold">
              Engineering Projects
            </h2>
            <div className="mt-3 space-y-5">
              {PROJECTS.map((proj) => (
                <div key={proj.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[#F1EFE7] print:text-black">
                      {proj.title}
                    </h3>
                    <span className="font-mono text-xs text-[#8E8E8E] print:text-gray-600">
                      {proj.timeline}
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[#C4C4C4] print:text-gray-800">
                    {proj.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <p className="mt-1.5 font-mono text-[11px] text-[#9A9A9A] print:text-gray-600">
                    Stack: {proj.stack.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Education & Achievements */}
          <section className="mt-7">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#C5F946] print:text-black print:font-bold">
              Education &amp; Leadership
            </h2>
            <div className="mt-3 space-y-3">
              {TIMELINE.map((t) => (
                <div key={t.id}>
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="min-w-0 flex-1 text-sm font-semibold text-[#F1EFE7] print:text-black">
                      {t.title} — <span className="font-normal">{t.organization}</span>
                    </p>
                    <span className="shrink-0 font-mono text-xs text-[#8E8E8E] print:text-gray-600">
                      {t.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#B5B5B5] print:text-gray-700">
                    {t.details.join(' ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Certificates */}
          <section className="mt-7">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#C5F946] print:text-black print:font-bold">
              Certificates
            </h2>
            <ul className="mt-2.5 list-disc space-y-1 pl-5 text-xs text-[#C4C4C4] print:text-gray-800">
              {CERTIFICATES.map((c) => (
                <li key={c.title}>
                  <strong className="text-[#F1EFE7] print:text-black">{c.title}</strong> — {c.issuer} ({c.date})
                  {c.credentialId ? ` [ID: ${c.credentialId}]` : ''}
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </main>
  );
}
