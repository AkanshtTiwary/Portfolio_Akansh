import { SKILL_GROUPS } from '../data/portfolio';
import VerticalCutReveal from './fancy/VerticalCutReveal';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-t border-white/10 bg-black py-16 text-white lg:py-[120px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-[65ch]">
          <p className="text-sm font-medium text-[#CFF56A]">Skills</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            <VerticalCutReveal
              splitBy="words"
              staggerDuration={0.04}
              transition={{ type: 'spring', stiffness: 200, damping: 24 }}
            >
              Tools I work with
            </VerticalCutReveal>
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="rounded-xl border border-white/10 border-t-2 border-t-[#CFF56A]/60 bg-[#0A0A0A] p-6 transition-colors hover:border-white/25"
            >
              <h3 className="font-display text-xl font-bold text-white">{group.category}</h3>
              <p className="mt-2 max-w-[65ch] text-sm text-[#A1A1AA]">{group.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-white/10 bg-black px-2.5 py-1 font-mono text-[13px] text-white/90 transition-colors hover:border-[#CFF56A]/50 hover:text-[#CFF56A]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
