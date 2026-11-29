'use client';

import { useEffect, useRef } from 'react';

export const FilmGrainCanvas = ({ opacity = 0.22 }: { opacity?: number }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = (canvas.width = 160);
    const h = (canvas.height = 200);
    const imgData = ctx.createImageData(w, h);
    const buf = new Uint32Array(imgData.data.buffer);

    const drawGrain = () => {
      for (let i = 0; i < buf.length; i++) {
        const v = (Math.random() * 255) | 0;
        // ABGR little-endian: subtle monochrome grain
        buf[i] = (55 << 24) | (v << 16) | (v << 8) | v;
      }
      ctx.putImageData(imgData, 0, 0);
    };

    drawGrain();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const id = setInterval(drawGrain, 65);
    return () => clearInterval(id);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ opacity }}
      className="pointer-events-none absolute inset-0 h-full w-full mix-blend-overlay"
    />
  );
};
