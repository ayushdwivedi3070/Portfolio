'use client';

import { useEffect, useRef } from 'react';

export type AtmosphereMode = 'sunlight' | 'rain' | 'snow' | 'starlight' | 'clear';

interface AtmosphereCanvasProps {
  mode: AtmosphereMode;
}

export const AtmosphereCanvas = ({ mode }: AtmosphereCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (mode === 'clear') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    type Particle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      phase: number;
      length?: number;
    };

    const count =
      mode === 'rain' ? 140 : mode === 'snow' ? 95 : mode === 'sunlight' ? 55 : 85;

    const particles: Particle[] = Array.from({ length: count }, () => {
      if (mode === 'rain') {
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: -1.8,
          vy: 11 + Math.random() * 6,
          size: 1 + Math.random() * 0.8,
          alpha: 0.18 + Math.random() * 0.3,
          phase: 0,
          length: 14 + Math.random() * 14,
        };
      }
      if (mode === 'snow') {
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: 0.8 + Math.random() * 1.6,
          size: 1.5 + Math.random() * 2.8,
          alpha: 0.25 + Math.random() * 0.55,
          phase: Math.random() * Math.PI * 2,
        };
      }
      if (mode === 'sunlight') {
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.3) * 0.25,
          vy: -0.15 - Math.random() * 0.25,
          size: 1.2 + Math.random() * 2.4,
          alpha: 0.15 + Math.random() * 0.4,
          phase: Math.random() * Math.PI * 2,
        };
      }
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.12,
        vy: -0.08 - Math.random() * 0.18,
        size: 0.8 + Math.random() * 1.8,
        alpha: 0.2 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.phase += 0.02;

        if (mode === 'rain') {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y > height) {
            p.y = -20;
            p.x = Math.random() * (width + 120);
          }
          if (p.x < -20) p.x = width + 20;

          ctx.strokeStyle = `rgba(148, 210, 255, ${p.alpha})`;
          ctx.lineWidth = p.size;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 1.4, p.y + (p.length || 18));
          ctx.stroke();
        } else if (mode === 'snow') {
          p.x += Math.sin(p.phase) * 0.6 + p.vx;
          p.y += p.vy;
          if (p.y > height + 10) {
            p.y = -10;
            p.x = Math.random() * width;
          }
          if (p.x > width) p.x = 0;
          if (p.x < 0) p.x = width;

          ctx.fillStyle = `rgba(241, 245, 249, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (mode === 'sunlight') {
          p.x += Math.sin(p.phase * 0.6) * 0.2 + p.vx;
          p.y += p.vy;
          if (p.y < -10) p.y = height + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.x < -10) p.x = width + 10;

          const glow = 0.65 + 0.35 * Math.sin(p.phase);
          ctx.fillStyle = `rgba(253, 224, 138, ${p.alpha * glow})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -5) p.y = height + 5;
          if (p.x > width) p.x = 0;
          if (p.x < 0) p.x = width;

          const twinkle = 0.5 + 0.5 * Math.sin(p.phase * 1.4);
          ctx.fillStyle = `rgba(207, 234, 255, ${p.alpha * twinkle})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, [mode]);

  if (mode === 'clear') return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden transition-opacity duration-700">
      {mode === 'sunlight' && (
        <>
          <div
            className="absolute -top-32 -right-32 h-[700px] w-[700px] rounded-full opacity-35 blur-[90px] transition-opacity duration-1000"
            style={{
              background:
                'radial-gradient(circle, rgba(251, 191, 36, 0.38) 0%, rgba(245, 158, 11, 0.12) 45%, transparent 72%)',
            }}
          />
          <div
            className="absolute -top-40 right-0 h-[120vh] w-[60vw] -rotate-12 opacity-20 blur-2xl transition-opacity duration-1000"
            style={{
              background:
                'linear-gradient(180deg, rgba(253, 224, 71, 0.28) 0%, rgba(253, 224, 71, 0.04) 55%, transparent 100%)',
            }}
          />
        </>
      )}

      {mode === 'rain' && (
        <div
          className="absolute inset-0 opacity-25 transition-opacity duration-1000"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, rgba(56, 189, 248, 0.16), transparent 65%)',
          }}
        />
      )}

      {mode === 'snow' && (
        <div
          className="absolute inset-0 opacity-20 transition-opacity duration-1000"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, rgba(226, 232, 240, 0.2), transparent 70%)',
          }}
        />
      )}

      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
};
