import { motion } from 'motion/react';
import VerticalCutReveal from './fancy/VerticalCutReveal';

const LANGUAGE_CARDS = [
  {
    code: '01',
    greeting: 'Hello',
    name: 'English',
    badge: 'Technical & Professional',
    detail: 'System architecture, technical writing, engineering collaboration, and documentation.',
  },
  {
    code: '02',
    greeting: 'नमस्ते',
    name: 'Hindi',
    badge: 'Native Fluency',
    detail: 'Fluent verbal and written communication across teams and stakeholders.',
  },
  {
    code: '03',
    greeting: 'Hallo',
    name: 'German',
    badge: 'A2 Level',
    detail: 'Elementary German proficiency (A2) for everyday conversation and international readiness.',
  },
];

export function LanguagesSection() {
  return (
    <section
      id="languages"
      className="border-t border-white/10 bg-black py-16 text-white lg:py-[120px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-[65ch]">
          <p className="text-sm font-medium text-[#CFF56A]">Languages &amp; Multilingual Achievement</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            <VerticalCutReveal
              splitBy="words"
              staggerDuration={0.04}
              transition={{ type: 'spring', stiffness: 200, damping: 24 }}
            >
              Communicating across three languages
            </VerticalCutReveal>
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {LANGUAGE_CARDS.map((lang, idx) => (
            <motion.article
              key={lang.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="flex flex-col justify-between rounded-2xl border border-white/15 border-t-2 border-t-[#CFF56A] bg-[#0A0A0A] p-7 transition-colors hover:border-white/30"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[13px] text-[#CFF56A]">{lang.code}</span>
                  <span className="rounded-full border border-[#CFF56A]/35 bg-[#CFF56A]/10 px-3 py-0.5 font-mono text-[13px] text-[#CFF56A]">
                    {lang.badge}
                  </span>
                </div>

                <p className="mt-6 font-display text-4xl font-bold text-white sm:text-5xl">
                  {lang.greeting}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">
                  {lang.name}
                </h3>
                <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[#A1A1AA]">
                  {lang.detail}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
