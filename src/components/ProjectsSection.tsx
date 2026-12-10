import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { PROJECTS, SUPPORTING_PROJECTS } from '../data/portfolio';

export function ProjectsSection() {
  return (
    <section id="projects" className="border-b border-[#242424] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 border-b border-[#242424] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C5F946]">
              03 // Featured Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#F1EFE7] sm:text-4xl">
              Selected Case Studies
            </h2>
          </div>
          <p className="font-mono text-xs text-[#8E8E8E]">
            Scan highlights here • Click any project for full architecture
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 1, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.25, delay: index * 0.03 }}
              className="group flex flex-col justify-between border border-[#282828] bg-[#131313] p-6 transition-colors hover:border-[#C5F946]/60"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="border border-[#C5F946]/40 bg-[#C5F946]/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#C5F946]">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-[#8E8E8E]">{project.timeline}</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-[#F1EFE7] sm:text-2xl">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="transition-colors group-hover:text-[#C5F946]"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-1.5 text-sm text-[#A8A8A8]">{project.subtitle}</p>

                <ul className="mt-4 space-y-2">
                  {project.highlights.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-[#D4D4D4]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#C5F946]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#2A2A2A] bg-[#1A1A1A] px-2 py-0.5 font-mono text-[11px] text-[#CCCCCC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#242424] pt-4">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 bg-[#F1EFE7] px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0C0C0C] transition-colors hover:bg-[#C5F946]"
                >
                  <span>Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#2E2E2E] px-3 py-2 font-mono text-xs text-[#D4D4D4] transition-colors hover:border-[#C5F946] hover:text-[#C5F946]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>Code</span>
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#2E2E2E] px-3 py-2 font-mono text-xs text-[#C5F946] transition-colors hover:border-[#C5F946]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Live</span>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Supporting Projects */}
        <div className="mt-10">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#8E8E8E]">
            More Repositories
          </h3>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {SUPPORTING_PROJECTS.map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-between gap-4 border border-[#242424] bg-[#121212] p-4"
              >
                <div className="min-w-0">
                  <h4 className="font-display text-sm font-semibold text-[#F1EFE7]">{item.title}</h4>
                  <p className="mt-1 truncate text-xs text-[#9A9A9A]">{item.description}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#F1EFE7] hover:text-[#C5F946]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>Repo</span>
                  </a>
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#C5F946] hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
