import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const GREETINGS = [
  { word: 'Hello', lang: 'English' },
  { word: 'नमस्ते', lang: 'Hindi' },
  { word: 'Hallo', lang: 'Deutsch · A2' },
];

export function GreetingIntro() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!visible) return;

    const t1 = setTimeout(() => setIndex(1), 760);
    const t2 = setTimeout(() => setIndex(2), 1520);
    const t3 = setTimeout(() => setVisible(false), 2400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-black text-white"
        >
          <div className="flex flex-col items-center gap-3 px-6 text-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={GREETINGS[index].word}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-5xl font-bold tracking-tight text-white sm:text-7xl"
              >
                {GREETINGS[index].word}
                <span className="text-[#CFF56A]">.</span>
              </motion.span>
            </AnimatePresence>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#A1A1AA]">
              {GREETINGS[index].lang}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute bottom-8 font-mono text-xs text-white/50 hover:text-[#CFF56A]"
          >
            Click anywhere to skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
