import { motion } from 'motion/react';
import { PROFILE, TIMELINE } from '../data/portfolio';
import VerticalCutReveal from './fancy/VerticalCutReveal';
import TextHighlighter from './fancy/TextHighlighter';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-white/10 bg-black py-16 text-white lg:py-[120px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#CFF56A]">About &amp; experience</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              <VerticalCutReveal
                splitBy="words"
                staggerDuration={0.04}
                transition={{ type: 'spring', stiffness: 200, damping: 24 }}
              >
                {PROFILE.about.lead}
              </VerticalCutReveal>
            </h2>
            <div className="mt-6 space-y-4">
              <p className="max-w-[65ch] text-[#A1A1AA]">
                I focus on the engineering layer where correctness matters most:{' '}
                <TextHighlighter
                  highlightColor="#CFF56A"
                  className="rounded-sm px-1 font-medium text-[#161616]"
                >
                  microservice isolation over RabbitMQ
                </TextHighlighter>{' '}
                (ServiQ),{' '}
                <TextHighlighter
                  highlightColor="#CFF56A"
                  className="rounded-sm px-1 font-medium text-[#161616]"
                >
                  atomic double-entry transactions
                </TextHighlighter>{' '}
                in MongoDB (Backend Ledger), and{' '}
                <TextHighlighter
                  highlightColor="#CFF56A"
                  className="rounded-sm px-1 font-medium text-[#161616]"
                >
                  hybrid deterministic + LLM pipelines
                </TextHighlighter>{' '}
                (1MinSpeaker).
              </p>
              <p className="max-w-[65ch] text-[#A1A1AA]">
                {PROFILE.about.paragraphs[1]}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative space-y-6 border-l border-white/15 pl-6 sm:pl-8">
              {TIMELINE.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35 }}
                  className="relative rounded-xl border border-white/10 bg-[#0A0A0A] p-5 transition-colors hover:border-[#CFF56A]/40"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-6 h-2.5 w-2.5 rounded-full bg-[#CFF56A] sm:-left-[39px]"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <span className="font-mono text-[13px] text-[#A1A1AA]">{item.period}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#CFF56A]">
                    {item.organization}
                    {item.location ? ` · ${item.location}` : ''}
                  </p>
                  <div className="mt-2 max-w-[65ch] space-y-1 text-[#A1A1AA]">
                    {item.details.map((d) => (
                      <p key={d}>{d}</p>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
