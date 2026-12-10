import { Award, GraduationCap, Trophy } from 'lucide-react';
import { CERTIFICATES, TIMELINE } from '../data/portfolio';

export function TimelineSection() {
  return (
    <section id="experience" className="border-b border-[#242424] bg-[#0F0F0F] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#242424] pb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C5F946]">
            04 · Education, Leadership &amp; Credentials
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F1EFE7] sm:text-4xl">
            Background &amp; Verified Certifications
          </h2>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Timeline */}
          <div className="space-y-6 lg:col-span-7">
            {TIMELINE.map((item) => {
              const Icon =
                item.kind === 'education'
                  ? GraduationCap
                  : item.kind === 'leadership'
                  ? Trophy
                  : Award;

              return (
                <div
                  key={item.id}
                  className="relative border border-[#262626] bg-[#141414] p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#C5F946]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{item.kind}</span>
                    </div>
                    <span className="font-mono text-xs text-[#8E8E8E]">{item.period}</span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-semibold text-[#F1EFE7]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#B2B2BC]">
                    {item.organization}
                    {item.location ? ` • ${item.location}` : ''}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {item.details.map((d) => (
                      <li key={d} className="text-sm leading-relaxed text-[#D0D0D8]">
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Certificates */}
          <div className="lg:col-span-5">
            <div className="border border-[#262626] bg-[#141414] p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#C5F946]">
                Verified Certificates
              </h3>
              <div className="mt-5 divide-y divide-[#242424]">
                {CERTIFICATES.map((cert) => (
                  <div key={cert.title} className="py-4 first:pt-0 last:pb-0">
                    <p className="font-display text-sm font-semibold text-[#F1EFE7]">{cert.title}</p>
                    <p className="mt-1 text-sm text-[#B2B2BC]">
                      {cert.issuer} • <span className="font-mono">{cert.date}</span>
                    </p>
                    {(cert.credentialId || cert.verifyNote) && (
                      <p className="mt-1.5 font-mono text-[11px] text-[#7D7D7D]">
                        {cert.credentialId ? `ID: ${cert.credentialId}` : cert.verifyNote}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
