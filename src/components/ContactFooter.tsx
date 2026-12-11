import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PROFILE } from '../data/portfolio';
import VerticalCutReveal from './fancy/VerticalCutReveal';
import LetterSwapPingPong from './fancy/LetterSwapPingPong';
import ComesInGoesOutUnderline from './fancy/UnderlineLink';

const CURRENT_YEAR = new Date().getFullYear();

export function ContactFooter() {
  return (
    <footer
      id="contact"
      className="border-t border-white/10 bg-black py-16 text-white lg:py-[120px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div
          className="rounded-2xl border border-white/15 bg-[#0A0A0A] p-8 sm:p-12"
          style={{
            backgroundImage:
              'radial-gradient(600px circle at 0% 0%, rgba(207, 245, 106, 0.08), transparent 60%)',
          }}
        >
          <div className="max-w-[65ch]">
            <p className="text-sm font-medium text-[#CFF56A]">Contact</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
              <VerticalCutReveal
                splitBy="words"
                staggerDuration={0.04}
                transition={{ type: 'spring', stiffness: 200, damping: 24 }}
              >
                Let&apos;s build something reliable together.
              </VerticalCutReveal>
            </h2>
            <p className="mt-4 text-[#A1A1AA]">
              Final-year B.Tech CSE student in India, open to Backend, Full-Stack, and AI Engineering roles.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex max-w-full items-center gap-2 rounded-full bg-[#CFF56A] px-6 py-3 text-sm font-medium text-[#161616] transition-colors hover:bg-white sm:px-7 sm:py-3.5 sm:text-base"
              >
                <LetterSwapPingPong label="Email Akansh" staggerFrom="first" />
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-base font-medium text-white hover:text-[#CFF56A]"
              >
                <GitHubIcon className="h-4 w-4" />
                <ComesInGoesOutUnderline as="span">GitHub</ComesInGoesOutUnderline>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-base font-medium text-white hover:text-[#CFF56A]"
              >
                <LinkedInIcon className="h-4 w-4" />
                <ComesInGoesOutUnderline as="span">LinkedIn</ComesInGoesOutUnderline>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-sm text-[#A1A1AA] sm:flex-row sm:items-center">
          <p>© {CURRENT_YEAR} {PROFILE.name}</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/playground" className="font-medium text-white hover:text-[#CFF56A]">
              <ComesInGoesOutUnderline as="span">Engineering Playground →</ComesInGoesOutUnderline>
            </Link>
            <Link to="/resume" className="font-medium text-white hover:text-[#CFF56A]">
              <ComesInGoesOutUnderline as="span">Resume →</ComesInGoesOutUnderline>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
