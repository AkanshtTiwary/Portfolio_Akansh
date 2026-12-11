import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { PROJECTS } from '../data/portfolio';
import VerticalCutReveal from './fancy/VerticalCutReveal';
import ComesInGoesOutUnderline from './fancy/UnderlineLink';
import LetterSwapPingPong from './fancy/LetterSwapPingPong';

export function ProjectsSection() {
  const selectedProjects = PROJECTS.filter((p) => p.featured).slice(0, 3);

  return (
    <section
      id="projects"
      className="border-t border-white/10 bg-black py-16 text-white lg:py-[120px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-[65ch]">
          <p className="text-sm font-medium text-[#CFF56A]">Selected work</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            <VerticalCutReveal
              splitBy="words"
              staggerDuration={0.04}
              transition={{ type: 'spring', stiffness: 200, damping: 24 }}
            >
              Systems built for reliability and clarity
            </VerticalCutReveal>
          </h2>
        </div>

        <div className="mt-14 space-y-16 lg:space-y-20">
          {selectedProjects.map((project, index) => {
            const isReversed = index % 2 === 1;

            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group grid gap-10 border-t border-white/15 pt-12 lg:grid-cols-12 lg:gap-12"
              >
                {/* Left/Alternating Column */}
                <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : ''}`}>
                  <p className="font-mono text-[13px] text-[#CFF56A]">
                    0{index + 1} · {project.category} · {project.timeline}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="transition-colors group-hover:text-[#CFF56A]"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-3 max-w-[65ch] text-[#A1A1AA]">{project.subtitle}</p>

                  {/* Compact Architecture Flow Strip */}
                  <div className="mt-6 rounded-xl border border-white/10 bg-[#0A0A0A] p-4 transition-colors group-hover:border-[#CFF56A]/35">
                    <p className="font-mono text-[13px] text-white/60">Architecture flow</p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {project.diagram.nodes.slice(0, 4).map((node, i, arr) => (
                        <span key={node.id} className="inline-flex items-center gap-2">
                          <span className="rounded-md border border-white/10 bg-black px-2.5 py-1 font-mono text-[13px] text-white/90">
                            {node.label}
                          </span>
                          {i < arr.length - 1 && (
                            <ArrowRight className="h-3.5 w-3.5 text-[#CFF56A]" aria-hidden="true" />
                          )}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-5">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#CFF56A] px-4 py-2 text-sm font-medium text-[#161616] transition-colors hover:bg-white"
                    >
                      <LetterSwapPingPong label="Read case study" staggerFrom="first" />
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-base font-medium text-white hover:text-[#CFF56A]"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <ComesInGoesOutUnderline as="span">GitHub</ComesInGoesOutUnderline>
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-base font-medium text-white hover:text-[#CFF56A]"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <ComesInGoesOutUnderline as="span">Live</ComesInGoesOutUnderline>
                      </a>
                    )}
                  </div>
                </div>

                {/* Right/Alternating Column */}
                <div className={`space-y-6 lg:col-span-7 ${isReversed ? 'lg:order-1' : ''}`}>
                  <div className="max-w-[65ch]">
                    <h4 className="font-display text-base font-semibold text-white">Problem</h4>
                    <p className="mt-1.5 text-[#A1A1AA]">{project.problem}</p>
                  </div>

                  <div className="max-w-[65ch]">
                    <h4 className="font-display text-base font-semibold text-white">What I built</h4>
                    <p className="mt-1.5 text-[#A1A1AA]">{project.solution}</p>
                  </div>

                  <div className="max-w-[65ch]">
                    <h4 className="font-display text-base font-semibold text-white">Key decision</h4>
                    <p className="mt-1.5 text-[#A1A1AA]">{project.contribution}</p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#0A0A0A] px-2.5 py-1 font-mono text-[13px] text-[#D4D4D8] transition-colors hover:border-[#CFF56A]/50 hover:text-[#CFF56A]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
