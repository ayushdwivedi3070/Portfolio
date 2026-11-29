'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { personalInfo } from './personal-info';

const LETTERS = 'AYUSH DWIVEDI'.split('');

export const IntroCurtain = () => {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 950;
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-curtain"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#0b0b0a] text-[#f4f5f4]"
        >
          {/* Ambient center glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-72 w-72 rounded-full bg-[var(--accent)]/15 blur-[110px]"
          />

          <div className="relative flex flex-col items-center gap-5 px-6 text-center">
            {/* Animated Monogram */}
            <motion.div
              initial={{ scale: 0.6, opacity: 0, rotate: -12 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-[var(--accent)] to-[var(--accent-secondary)] text-lg font-extrabold text-white shadow-2xl shadow-[var(--accent)]/30"
            >
              {personalInfo.initials}
            </motion.div>

            {/* Staggered Letter Reveal */}
            <div className="flex flex-wrap justify-center overflow-hidden">
              {LETTERS.map((ch, idx) => (
                <motion.span
                  key={idx}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.08 + idx * 0.028,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`mono-label text-sm font-bold tracking-[0.22em] sm:text-base ${
                    ch === ' ' ? 'w-3' : ''
                  }`}
                >
                  {ch}
                </motion.span>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="mono-label text-[10px] tracking-[0.25em] text-[#9b9e98]"
            >
              FULL-STACK ENGINEER · PORTFOLIO
            </motion.div>

            {/* Progress Bar + Live Percentage */}
            <div className="mt-1 flex w-52 flex-col gap-2">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                <div
                  style={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-secondary)] transition-[width] duration-75"
                />
              </div>
              <div className="mono-label flex items-center justify-between text-[10px] text-[#9b9e98]">
                <span>{progress < 100 ? 'LOADING' : 'READY'}</span>
                <span className="text-[var(--accent)]">{progress}%</span>
              </div>
            </div>
          </div>

          {/* Glowing bottom sweep edge */}
          <div className="absolute right-0 bottom-0 left-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--accent)]/60 to-transparent" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
