import { useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, FileText, Terminal } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';

const TOPOLOGY_TABS: { slug: 'serviq' | 'backend-ledger' | '1minspeaker'; label: string }[] = [
  { slug: 'serviq', label: 'ServiQ' },
  { slug: 'backend-ledger', label: 'Ledger' },
  { slug: '1minspeaker', label: '1MinSpeaker AI' },
];

export function Hero() {
  const [selectedSlug, setSelectedSlug] = useState<'serviq' | 'backend-ledger' | '1minspeaker'>('serviq');
  const [spotlight, setSpotlight] = useState({ x: 50, y: 30, active: false });
  const activeProject = PROJECTS.find((p) => p.slug === selectedSlug) ?? PROJECTS[0];

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((s) => ({ ...s, active: false }))}
      className="tech-grid-bg relative overflow-hidden border-b border-[#242424] py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(600px circle at ${spotlight.x}% ${spotlight.y}%, rgba(197, 249, 70, 0.06), transparent 60%)`,
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Immediate Recruiter-First Identity */}
          <div className="lg:col-span-6">
            <div className="mb-5 flex items-center gap-3.5">
              <img
                src="/akansh-portrait.jpg"
                alt="Akansh Tiwary"
                width={48}
                height={48}
                className="h-12 w-12 shrink-0 border border-[#C5F946]/60 object-cover object-top"
              />
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C5F946]">
                  {PROFILE.name} — {PROFILE.role}
                </p>
                <div className="mt-1 inline-flex items-center gap-2">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C5F946] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C5F946]" />
                  </span>
                  <span className="font-mono text-[11px] text-[#B8B8B8]">{PROFILE.status}</span>
                </div>
              </div>
            </div>

            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#F1EFE7] sm:text-5xl lg:text-[3.25rem]">
              {PROFILE.headline}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#B5B5B5]">
              {PROFILE.heroIntro}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <motion.a
                href="#projects"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 bg-[#C5F946] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#0C0C0C]"
              >
                <span>Case Studies</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>

              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/resume"
                  className="inline-flex items-center gap-2 border border-[#343434] bg-[#151515] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#F1EFE7] transition-colors hover:border-[#C5F946] hover:text-[#C5F946]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Resume</span>
                </Link>
              </motion.div>

              <div className="flex items-center gap-2 sm:ml-2">
                <motion.a
                  whileHover={{ y: -2 }}
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Akansh Tiwary on GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#2C2C2C] bg-[#141414] text-[#D4D4D4] transition-colors hover:border-[#C5F946] hover:text-[#C5F946]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Akansh Tiwary on LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#2C2C2C] bg-[#141414] text-[#D4D4D4] transition-colors hover:border-[#C5F946] hover:text-[#C5F946]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </motion.a>
              </div>
            </div>

            {/* Quick Fact Strip */}
            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-[#242424] pt-6">
              <div>
                <p className="font-display text-2xl font-bold text-[#F1EFE7]">9</p>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#8E8E8E]">
                  Microservices
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#F1EFE7]">ACID</p>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#8E8E8E]">
                  Ledger Engine
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#F1EFE7]">200+</p>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#8E8E8E]">
                  LeetCode Solved
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Live Animated System Topology */}
          <div className="lg:col-span-6">
            <div className="border border-[#2A2A2A] bg-[#111111]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#242424] bg-[#161616] px-4 py-3">
                <div className="flex items-center gap-2 font-mono text-xs text-[#A3A3A3]">
                  <Terminal className="h-3.5 w-3.5 text-[#C5F946]" aria-hidden="true" />
                  <span>system_topology.view</span>
                </div>
                <div className="flex items-center gap-1" role="tablist" aria-label="Select system architecture preview">
                  {TOPOLOGY_TABS.map((tab) => {
                    const active = selectedSlug === tab.slug;
                    return (
                      <button
                        key={tab.slug}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedSlug(tab.slug)}
                        className={`relative px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                          active ? 'text-[#0C0C0C] font-semibold' : 'text-[#A3A3A3] hover:text-[#F1EFE7]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="hero-topology-pill"
                            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                            className="absolute inset-0 bg-[#C5F946]"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-3 sm:p-4">
                <ArchitectureDiagram
                  title={activeProject.diagram.title}
                  nodes={activeProject.diagram.nodes}
                  edges={activeProject.diagram.edges}
                  autoPulse
                />
                <div className="mt-3 flex items-center justify-between gap-4 border-t border-[#242424] pt-3">
                  <p className="text-xs text-[#9A9A9A] line-clamp-1">{activeProject.subtitle}</p>
                  <Link
                    to={`/projects/${activeProject.slug}`}
                    className="shrink-0 font-mono text-xs text-[#C5F946] hover:underline"
                  >
                    Case Study →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
