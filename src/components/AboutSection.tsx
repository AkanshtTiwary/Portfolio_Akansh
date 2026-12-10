import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolio';

const PRINCIPLES = [
  {
    code: '01',
    title: 'ACID & Invariants',
    body: 'Immutable ledgers, idempotency keys, and derived balances over mutable counters.',
  },
  {
    code: '02',
    title: 'Service Isolation',
    body: 'Database-per-service boundaries and RabbitMQ event buses for resilient backends.',
  },
  {
    code: '03',
    title: 'Grounded AI',
    body: 'Pair deterministic code with LLMs—verified metrics in, strict JSON out.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[#242424] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C5F946]">
              01 · About
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F1EFE7] sm:text-4xl">
              {PROFILE.about.lead}
            </h2>
            <div className="mt-6 border border-[#282828] bg-[#131313] p-2">
              <div className="overflow-hidden">
                <img
                  src="/akansh-portrait.jpg"
                  alt="Portrait of Akansh Tiwary"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
              <div className="flex items-center justify-between px-1 pt-2.5 pb-1 font-mono text-[11px] text-[#8E8E8E]">
                <span>{PROFILE.name}</span>
                <span className="text-[#C5F946]">{PROFILE.location}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-8">
            {PROFILE.about.paragraphs.map((para, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 1, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="text-base leading-relaxed text-[#D0D0D8]"
              >
                {para}
              </motion.p>
            ))}

            <div className="grid gap-4 pt-4 sm:grid-cols-3">
              {PRINCIPLES.map((item, idx) => (
                <motion.div
                  key={item.code}
                  initial={{ opacity: 1, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.25, delay: idx * 0.04 }}
                  className="border border-[#262626] bg-[#141414] p-4 transition-colors hover:border-[#C5F946]/60"
                >
                  <span className="font-mono text-xs text-[#C5F946]">{item.code}</span>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-[#F1EFE7]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#B2B2BC]">{item.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
