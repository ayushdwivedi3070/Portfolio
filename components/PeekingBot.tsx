'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

type Mood = 'happy' | 'curious' | 'excited' | 'wink';

export const PeekingBot = ({ onWaveClick }: { onWaveClick?: () => void }) => {
  const [side, setSide] = useState<'left' | 'right'>('right');
  const [peeking, setPeeking] = useState(true);
  const [bubble, setBubble] = useState('Hi! 👋');
  const [mood, setMood] = useState<Mood>('happy');
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    const blinkId = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 150);
    }, 3400);

    let hideTimer: ReturnType<typeof setTimeout> | null = null;

    const onScroll = () => {
      const y = window.scrollY;
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = y / docH;

      if (pct < 0.25) {
        setSide('right');
        setBubble('Hi! 👋');
        setMood('happy');
      } else if (pct < 0.55) {
        setSide('left');
        setBubble('Check Skills ⚡');
        setMood('curious');
      } else if (pct < 0.82) {
        setSide('right');
        setBubble('See EduPortal 🚀');
        setMood('excited');
      } else {
        setSide('left');
        setBubble("Let's Talk! ✉️");
        setMood('wink');
      }

      setPeeking(true);
      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(() => setPeeking(false), 2400);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      clearInterval(blinkId);
      if (hideTimer) clearTimeout(hideTimer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const isLeft = side === 'left';

  return (
    <div
      style={{
        left: isLeft ? 0 : 'auto',
        right: isLeft ? 'auto' : 0,
      }}
      className="pointer-events-none fixed top-[38%] z-30 hidden items-center sm:flex"
    >
      {/* Speech Bubble */}
      {!isLeft && peeking && (
        <motion.span
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
          className="mr-1 rounded-xl border border-[var(--border)] bg-[var(--surface)]/95 px-2.5 py-1 text-[11px] font-semibold text-[var(--foreground)] shadow-lg backdrop-blur-md"
        >
          {bubble}
        </motion.span>
      )}

      <button
        type="button"
        onClick={onWaveClick}
        aria-label="Interactive Developer Guide"
        className="pointer-events-auto relative h-[128px] w-[86px] cursor-pointer overflow-hidden focus:outline-none"
      >
        {/* Head + Curved Torso */}
        <motion.div
          initial={false}
          animate={{
            x: peeking ? (isLeft ? -18 : 18) : isLeft ? -90 : 90,
          }}
          transition={{ type: 'spring', stiffness: 220, damping: 24, mass: 0.85 }}
          className="absolute inset-0"
        >
          <svg
            width="86"
            height="128"
            viewBox="0 0 90 130"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={isLeft ? '' : 'scale-x-[-1]'}
          >
            <defs>
              <linearGradient id="pSkin" x1="45" y1="18" x2="45" y2="78" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#f2c4a2" />
                <stop offset="100%" stopColor="#d99b72" />
              </linearGradient>
              <linearGradient id="pHair" x1="45" y1="8" x2="45" y2="42" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#27272a" />
                <stop offset="100%" stopColor="#09090b" />
              </linearGradient>
              <linearGradient id="pSweater" x1="45" y1="78" x2="45" y2="128" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
            </defs>

            {/* Torso curving smoothly into screen edge */}
            <path d="M0 78 C32 74 60 88 58 108 C56 122 26 128 0 118 Z" fill="url(#pSweater)" />
            <path d="M18 76 L34 90 L44 79 L36 74 Z" fill="#dbeafe" />
            <rect x="14" y="62" width="22" height="18" rx="6" fill="#d99b72" />

            <g transform="rotate(6 34 45)">
              <ellipse cx="14" cy="46" rx="4.5" ry="7.5" fill="#df9f76" />
              <rect x="14" y="18" width="46" height="50" rx="22" fill="url(#pSkin)" />
              <path
                d="M15 48 C16 61 25 68 37 68 C49 68 58 61 59 48 C57 57 48 63 37 63 C26 63 17 57 15 48 Z"
                fill="#18181b"
                fillOpacity="0.2"
              />
              <path
                d="M12 36 C11 16 24 7 39 7 C53 7 62 16 61 36 C58 25 49 20 37 21 C24 20 16 25 12 36 Z"
                fill="url(#pHair)"
              />

              {/* Mood-aware Eyebrows */}
              {mood === 'curious' ? (
                <>
                  <path d="M40 31 Q45 28 50 32" stroke="#18181b" strokeWidth="2.1" strokeLinecap="round" />
                  <path d="M22 35 Q26 34 30 35" stroke="#18181b" strokeWidth="2.1" strokeLinecap="round" />
                </>
              ) : mood === 'excited' ? (
                <>
                  <path d="M40 31 Q45 28.5 50 31" stroke="#18181b" strokeWidth="2.1" strokeLinecap="round" />
                  <path d="M22 31 Q26 28.5 30 31" stroke="#18181b" strokeWidth="2.1" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <path d="M40 34 Q45 31.5 50 34" stroke="#18181b" strokeWidth="2.1" strokeLinecap="round" />
                  <path d="M22 34 Q26 32 30 34" stroke="#18181b" strokeWidth="2.1" strokeLinecap="round" />
                </>
              )}

              {/* Mood-aware Eyes + Blinking */}
              {blinking ? (
                <>
                  <path d="M41 42 Q45 44 49 42" stroke="#27272a" strokeWidth="2" strokeLinecap="round" />
                  <path d="M22 42 Q26 44 30 42" stroke="#27272a" strokeWidth="2" strokeLinecap="round" />
                </>
              ) : mood === 'wink' ? (
                <>
                  <path d="M41 42 Q45 39 49 42" stroke="#27272a" strokeWidth="2.2" strokeLinecap="round" />
                  <ellipse cx="26" cy="42" rx="4.2" ry="3.2" fill="#ffffff" />
                  <circle cx="26.5" cy="42" r="2.1" fill="#291d16" />
                  <circle cx="27.2" cy="41.2" r="0.8" fill="#ffffff" />
                </>
              ) : (
                <>
                  <ellipse cx="45" cy="42" rx="4.2" ry={mood === 'excited' ? 3.8 : 3.2} fill="#ffffff" />
                  <circle cx="45.5" cy="42" r="2.1" fill="#291d16" />
                  <circle cx="46.2" cy="41.2" r="0.8" fill="#ffffff" />

                  <ellipse cx="26" cy="42" rx="4.2" ry={mood === 'excited' ? 3.8 : 3.2} fill="#ffffff" />
                  <circle cx="26.5" cy="42" r="2.1" fill="#291d16" />
                  <circle cx="27.2" cy="41.2" r="0.8" fill="#ffffff" />
                </>
              )}

              {/* Nose */}
              <path d="M36 43 Q39 49 35 51" stroke="#b97b56" strokeWidth="1.7" strokeLinecap="round" fill="none" />

              {/* Mood-aware Mouth */}
              {mood === 'excited' ? (
                <path d="M28 56 Q36.5 66 45 56 Z" fill="#7c2d12" stroke="#8c4a32" strokeWidth="1.4" />
              ) : mood === 'curious' ? (
                <ellipse cx="37" cy="58" rx="3.2" ry="2.6" fill="#8c4a32" />
              ) : (
                <path d="M28 57 Q36 62.5 45 57" stroke="#8c4a32" strokeWidth="2" strokeLinecap="round" fill="none" />
              )}
            </g>
          </svg>
        </motion.div>

        {/* Realistic Shaded Fingers + Nails + Knuckles gripping the viewport edge */}
        <motion.div
          initial={false}
          animate={{ y: peeking ? 14 : 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 22 }}
          style={{
            left: isLeft ? 0 : 'auto',
            right: isLeft ? 'auto' : 0,
          }}
          className="absolute top-[50px]"
        >
          <svg
            width="24"
            height="42"
            viewBox="0 0 24 42"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`drop-shadow-md ${isLeft ? '' : 'scale-x-[-1]'}`}
          >
            <defs>
              <linearGradient id="fingerSkin" x1="0" y1="0" x2="20" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#d49670" />
                <stop offset="65%" stopColor="#eab794" />
                <stop offset="100%" stopColor="#f3cbb0" />
              </linearGradient>
            </defs>

            {/* 4 Anatomical Fingers with knuckles & subtle nails */}
            {[
              { y: 2, w: 16, h: 7 },
              { y: 10.5, w: 20, h: 7.5 },
              { y: 19.5, w: 18.5, h: 7 },
              { y: 28, w: 14.5, h: 6.5 },
            ].map((f, idx) => (
              <g key={idx}>
                <rect
                  x="-2"
                  y={f.y}
                  width={f.w}
                  height={f.h}
                  rx={f.h / 2}
                  fill="url(#fingerSkin)"
                  stroke="#a86d4a"
                  strokeWidth="0.9"
                />
                {/* Knuckle crease */}
                <path
                  d={`M ${f.w * 0.42} ${f.y + 1.8} Q ${f.w * 0.46} ${f.y + f.h / 2} ${f.w * 0.42} ${f.y + f.h - 1.8}`}
                  stroke="#b97b56"
                  strokeWidth="0.8"
                  strokeLinecap="round"
                  opacity="0.65"
                />
                {/* Subtle fingernail */}
                <rect
                  x={f.w - 6.8}
                  y={f.y + 1.5}
                  width="3.8"
                  height={f.h - 3}
                  rx="1.6"
                  fill="#fae3d4"
                  opacity="0.85"
                />
              </g>
            ))}
          </svg>
        </motion.div>
      </button>

      {isLeft && peeking && (
        <motion.span
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
          className="ml-1 rounded-xl border border-[var(--border)] bg-[var(--surface)]/95 px-2.5 py-1 text-[11px] font-semibold text-[var(--foreground)] shadow-lg backdrop-blur-md"
        >
          {bubble}
        </motion.span>
      )}
    </div>
  );
};
