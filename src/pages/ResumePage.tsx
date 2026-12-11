import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Printer } from 'lucide-react';
import { CERTIFICATES, LANGUAGES, PROFILE, PROJECTS, SKILL_GROUPS, TIMELINE } from '../data/portfolio';

export function ResumePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main id="main-content" className="bg-black py-10 text-white sm:py-16 print:bg-white print:text-black">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#A1A1AA] hover:text-[#CFF56A]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-[#CFF56A] px-5 py-2.5 text-sm font-medium text-[#161616] hover:bg-white"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Print / Save as PDF</span>
          </button>
        </div>

        {/* Clean Printable Resume Sheet */}
        <article className="border border-white/15 bg-[#0A0A0A] p-6 text-white sm:p-10 print:border-0 print:bg-white print:p-0 print:text-black">
          <header className="border-b border-white/15 pb-5 print:border-gray-300">
            <h1 className="font-display text-3xl font-bold text-white print:text-black">
              {PROFILE.name}
            </h1>
            <p className="mt-1 text-sm font-medium text-[#CFF56A] print:text-gray-700">
              {PROFILE.role} • {PROFILE.location}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[13px] text-[#A1A1AA] print:text-gray-700">
              <span>Email: {PROFILE.email}</span>
              <span>GitHub: github.com/AkanshtTiwary</span>
              <span>LinkedIn: linkedin.com/in/akansh-tiwary2526</span>
            </div>
          </header>

          {/* Skills */}
          <section className="mt-6">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#CFF56A] print:text-black">
              Technical Skills
            </h2>
            <div className="mt-3 space-y-1.5 text-sm text-[#D4D4D8] print:text-gray-800">
              {SKILL_GROUPS.map((g) => (
                <p key={g.id}>
                  <strong className="text-white print:text-black">{g.category}:</strong>{' '}
                  {g.items.join(', ')}
                </p>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mt-7">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#CFF56A] print:text-black">
              Engineering Projects
            </h2>
            <div className="mt-3 space-y-5">
              {PROJECTS.map((proj) => (
                <div key={proj.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-white print:text-black">
                      {proj.title}
                    </h3>
                    <span className="font-mono text-[13px] text-[#A1A1AA] print:text-gray-600">
                      {proj.timeline}
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-[#D4D4D8] print:text-gray-800">
                    {proj.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <p className="mt-1.5 font-mono text-[13px] text-[#A1A1AA] print:text-gray-600">
                    Stack: {proj.stack.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Education & Achievements */}
          <section className="mt-7">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#CFF56A] print:text-black">
              Education &amp; Leadership
            </h2>
            <div className="mt-3 space-y-3">
              {TIMELINE.map((t) => (
                <div key={t.id}>
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="min-w-0 flex-1 text-sm font-semibold text-white print:text-black">
                      {t.title} — <span className="font-normal text-[#A1A1AA] print:text-gray-700">{t.organization}</span>
                    </p>
                    <span className="shrink-0 font-mono text-[13px] text-[#A1A1AA] print:text-gray-600">
                      {t.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-[#D4D4D8] print:text-gray-700">
                    {t.details.join(' ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Certificates */}
          <section className="mt-7">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#CFF56A] print:text-black">
              Certificates
            </h2>
            <ul className="mt-2.5 list-disc space-y-1 pl-5 text-sm text-[#D4D4D8] print:text-gray-800">
              {CERTIFICATES.map((c) => (
                <li key={c.title}>
                  <strong className="text-white print:text-black">{c.title}</strong> — {c.issuer} ({c.date})
                  {c.credentialId ? ` [ID: ${c.credentialId}]` : ''}
                </li>
              ))}
            </ul>
          </section>
          {/* Languages */}
          <section className="mt-7">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#CFF56A] print:text-black">
              Languages
            </h2>
            <p className="mt-2 text-sm text-[#D4D4D8] print:text-gray-800">
              {LANGUAGES.map((l) => (l.level ? `${l.name} (${l.level})` : l.name)).join(' · ')}
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
