import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-[#242424] bg-[#0F0F0F] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 border-b border-[#242424] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C5F946]">
              02 // Stack
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#F1EFE7] sm:text-4xl">
              Core Engineering Stack
            </h2>
          </div>
          <p className="font-mono text-xs text-[#8E8E8E]">
            Linked directly to shipped projects.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <motion.article
              key={group.id}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col justify-between border border-[#262626] bg-[#141414] p-5 transition-colors hover:border-[#3A3A3A]"
            >
              <div>
                <h3 className="font-display text-base font-semibold text-[#F1EFE7]">
                  {group.category}
                </h3>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="border border-[#2C2C2C] bg-[#1B1B1B] px-2.5 py-1 font-mono text-xs text-[#E4E4E4]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#222222] pt-3">
                {group.linkedProjects.map((proj) => (
                  <Link
                    key={proj.slug}
                    to={`/projects/${proj.slug}`}
                    className="inline-flex items-center gap-0.5 font-mono text-xs text-[#C5F946] hover:underline"
                  >
                    <span>{proj.title}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
