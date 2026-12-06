import React, { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';

export interface ConfettiHandle {
  burst: () => void;
}

interface Particle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rot: number;
  vrot: number;
  color: string;
  life: number;
  isStar: boolean;
}

const POOL_SIZE = 96;
const BRAND_CONFETTI_COLORS = ['#C82E2E', '#C9AB7A', '#E0B96B', '#FFF4E3', '#292421'];

export const ConfettiCanvas = forwardRef<ConfettiHandle>((_, ref) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const poolRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    poolRef.current = Array.from({ length: POOL_SIZE }, () => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      w: 7,
      h: 4,
      rot: 0,
      vrot: 0,
      color: '#C82E2E',
      life: 0,
      isStar: false,
    }));

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const drawStar = (ctx: CanvasRenderingContext2D, r: number) => {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = (i * 4 * Math.PI) / 5 - Math.PI / 2;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  };

  const step = () => {
    const canvas = canvasRef.current;
    if (!canvas) {
      rafRef.current = null;
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      rafRef.current = null;
      return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let alive = 0;
    const pool = poolRef.current;
    for (let i = 0; i < pool.length; i++) {
      const p = pool[i];
      if (!p.active) continue;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22;
      p.vx *= 0.992;
      p.rot += p.vrot;
      p.life -= 0.011;
      if (p.life <= 0 || p.y > canvas.height + 24) {
        p.active = false;
        continue;
      }
      alive++;
      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life * 1.4);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.isStar) {
        drawStar(ctx, p.w * 0.72);
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      ctx.restore();
    }

    if (alive > 0) {
      rafRef.current = requestAnimationFrame(step);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      rafRef.current = null;
    }
  };

  useImperativeHandle(ref, () => ({
    burst: () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      }
      const pool = poolRef.current;
      for (let i = 0; i < pool.length; i++) {
        const p = pool[i];
        p.active = true;
        p.x = canvas.width * (0.18 + Math.random() * 0.64);
        p.y = canvas.height * (0.28 + Math.random() * 0.14);
        p.vx = (Math.random() - 0.5) * 9.5;
        p.vy = -Math.random() * 9.5 - 2.8;
        p.w = 5 + Math.random() * 6;
        p.h = 3.5 + Math.random() * 4;
        p.rot = Math.random() * Math.PI * 2;
        p.vrot = (Math.random() - 0.5) * 0.22;
        p.color = BRAND_CONFETTI_COLORS[i % BRAND_CONFETTI_COLORS.length];
        p.life = 0.85 + Math.random() * 0.45;
        p.isStar = i % 7 === 0;
      }
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(step);
      }
    },
  }));

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-50 h-full w-full"
    />
  );
});

ConfettiCanvas.displayName = 'ConfettiCanvas';
