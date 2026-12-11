import { useEffect, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowDown, ArrowDownRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import VerticalCutReveal from './fancy/VerticalCutReveal';
import LetterSwapPingPong from './fancy/LetterSwapPingPong';
import ComesInGoesOutUnderline from './fancy/UnderlineLink';

export function Hero() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 30, y: 40, active: false });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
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
      className="relative flex min-h-[calc(100svh-68px)] items-center overflow-hidden bg-black py-16 text-white lg:py-[120px]"
    >
      {/* Background: Ultra-sharp HDR rotating rock as the Hero center of attraction */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-black">
        <img
          src="/hero-asteroid-hdr.jpg"
          alt=""
          className={`${
            prefersReducedMotion ? '' : 'asteroid-loop'
          } h-full w-full object-cover object-center opacity-100 brightness-110 contrast-110 saturate-110`}
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.28) 38%, rgba(0,0,0,0) 62%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 80%, #000000 100%)',
          }}
        />
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(540px circle at ${spotlight.x}% ${spotlight.y}%, rgba(207, 245, 106, 0.08), transparent 60%)`,
          }}
        />
      </div>

      {/* Container max 1200px */}
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="flex max-w-[640px] flex-col items-start gap-6">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
            <motion.div
              initial={{ opacity: 0.9, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="h-[152px] w-[128px] shrink-0 overflow-hidden rounded-2xl border border-white/25 shadow-[0_0_40px_rgba(207,245,106,0.16)] sm:h-[184px] sm:w-[154px]"
            >
              <img
                src="/akansh-portrait.jpg"
                alt="Akansh Tiwary"
                width={154}
                height={184}
                className="h-full w-full origin-[50%_74%] scale-[1.38] object-cover object-[50%_74%]"
              />
            </motion.div>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/65 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#CFF56A] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#CFF56A]" />
              </span>
              <span className="text-sm font-medium text-[#CFF56A]">
                {PROFILE.name} — {PROFILE.role}
              </span>
            </div>
          </div>

          <div>
            <h1 className="font-display text-[clamp(36px,4.2vw,58px)] font-bold leading-[1.06] text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.9)]">
              <VerticalCutReveal
                splitBy="words"
                staggerDuration={0.045}
                staggerFrom="first"
                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
              >
                {PROFILE.headline}
              </VerticalCutReveal>
            </h1>

            <p className="mt-4 max-w-[54ch] text-base leading-[1.65] text-white/90 drop-shadow-[0_1px_12px_rgba(0,0,0,0.9)] md:text-lg">
              {PROFILE.heroIntro}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <motion.a
                href="#projects"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-full bg-[#CFF56A] px-6 py-3 text-base font-medium text-[#161616] transition-colors hover:bg-white"
              >
                <LetterSwapPingPong label="View work" staggerFrom="center" />
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>

              <Link
                to="/resume"
                className="inline-flex items-center rounded-full border border-white/40 bg-black/50 px-6 py-3 text-base font-medium text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/10"
              >
                <ComesInGoesOutUnderline as="span">Resume</ComesInGoesOutUnderline>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        href="#projects"
        aria-label="Scroll to selected work"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-medium text-white/60 transition-colors hover:text-[#CFF56A] md:inline-flex"
      >
        <span>Scroll to explore</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
