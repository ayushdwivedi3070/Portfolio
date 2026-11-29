'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

interface ParticlePortraitProps {
  src: string;
  alt: string;
}

export const ParticlePortrait = ({ src, alt }: ParticlePortraitProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [assembled, setAssembled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setAssembled(true);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    img.onload = () => {
      const W = (canvas.width = 360);
      const H = (canvas.height = 450);

      const off = document.createElement('canvas');
      const cols = 72;
      const rows = 90;
      off.width = cols;
      off.height = rows;
      const offCtx = off.getContext('2d');
      if (!offCtx) {
        setAssembled(true);
        return;
      }

      const imgRatio = img.width / img.height;
      const boxRatio = cols / rows;
      let sx = 0,
        sy = 0,
        sw = img.width,
        sh = img.height;
      if (imgRatio > boxRatio) {
        sw = img.height * boxRatio;
        sx = (img.width - sw) / 2;
      } else {
        sh = img.width / boxRatio;
      }
      offCtx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      const pixels = offCtx.getImageData(0, 0, cols, rows).data;

      type Grain = {
        tx: number;
        ty: number;
        sx: number;
        sy: number;
        color: string;
        size: number;
        delay: number;
      };

      const grains: Grain[] = [];
      const cellW = W / cols;
      const cellH = H / rows;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = (r * cols + c) * 4;
          if (pixels[idx + 3] < 20) continue;

          const tx = c * cellW;
          const ty = r * cellH;
          const angle = Math.random() * Math.PI * 2;
          const spread = 90 + Math.random() * 210;

          grains.push({
            tx,
            ty,
            sx: tx + Math.cos(angle) * spread,
            sy: ty + Math.sin(angle) * spread,
            color: `rgb(${pixels[idx]},${pixels[idx + 1]},${pixels[idx + 2]})`,
            size: Math.max(cellW, cellH) * 0.95,
            delay: Math.random() * 0.25,
          });
        }
      }

      const start = performance.now();
      const duration = 1400;

      const tick = (now: number) => {
        const elapsed = (now - start) / duration;
        ctx.clearRect(0, 0, W, H);

        for (const g of grains) {
          const localT = Math.min(1, Math.max(0, (elapsed - g.delay) / (1 - g.delay)));
          const ease = 1 - Math.pow(1 - localT, 3);
          const x = g.sx + (g.tx - g.sx) * ease;
          const y = g.sy + (g.ty - g.sy) * ease;
          ctx.fillStyle = g.color;
          ctx.fillRect(x, y, g.size, g.size);
        }

        if (elapsed < 1) {
          animId = requestAnimationFrame(tick);
        } else {
          setAssembled(true);
        }
      };

      animId = requestAnimationFrame(tick);
    };

    img.onerror = () => setAssembled(true);
    return () => cancelAnimationFrame(animId);
  }, [src]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
          assembled ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <Image
        src={src}
        alt={alt}
        fill
        className={`object-cover transition-all duration-700 hover:scale-105 ${
          assembled ? 'opacity-100' : 'opacity-0'
        }`}
        priority
      />
    </>
  );
};
