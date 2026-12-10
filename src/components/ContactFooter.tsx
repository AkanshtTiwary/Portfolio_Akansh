import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, FileText, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PROFILE } from '../data/portfolio';

const CURRENT_YEAR = new Date().getFullYear();

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mailto if clipboard is blocked
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="bg-[#0C0C0C] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border border-[#262626] bg-[#121212] p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C5F946]">
              06 // Contact
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F1EFE7] sm:text-4xl">
              Open to Backend, Full-Stack &amp; AI Roles
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#B5B5B5]">
              Final-year B.Tech CSE student in India. Direct email is the fastest way to reach me for interviews or collaborations.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex flex-1 items-center justify-center gap-2 bg-[#C5F946] px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#0C0C0C] transition-transform hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Akansh</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-2 border border-[#303030] bg-[#181818] px-4 py-3.5 font-mono text-xs text-[#F1EFE7] transition-colors hover:border-[#C5F946] hover:text-[#C5F946]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#C5F946]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <p className="font-mono text-xs text-[#8E8E8E]">{PROFILE.email}</p>

            <div className="mt-2 grid grid-cols-3 gap-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 border border-[#262626] bg-[#161616] py-2.5 font-mono text-xs text-[#D4D4D4] transition-colors hover:border-[#C5F946] hover:text-[#C5F946]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 border border-[#262626] bg-[#161616] py-2.5 font-mono text-xs text-[#D4D4D4] transition-colors hover:border-[#C5F946] hover:text-[#C5F946]"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <Link
                to="/resume"
                className="inline-flex items-center justify-center gap-1.5 border border-[#262626] bg-[#161616] py-2.5 font-mono text-xs text-[#D4D4D4] transition-colors hover:border-[#C5F946] hover:text-[#C5F946]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#1F1F1F] pt-6 font-mono text-xs text-[#757575] sm:flex-row sm:items-center">
          <p>© {CURRENT_YEAR} {PROFILE.name}. Engineered with React, TypeScript &amp; Tailwind CSS.</p>
          <p>{PROFILE.status}</p>
        </div>
      </div>
    </footer>
  );
}
