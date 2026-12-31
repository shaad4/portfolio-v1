'use client';

import { useEffect, useRef } from 'react';

const between = (min: number, max: number) => min + Math.random() * (max - min);

// Paint each silhouette once. The animation only positions the small sprites.
function sprite(color: string, crystal = false) {
  const image = document.createElement('canvas');
  image.width = image.height = 48;
  const ctx = image.getContext('2d')!;
  ctx.translate(24, 24);
  if (crystal) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 3.5;
    ctx.filter = 'blur(1.8px)';
    ctx.lineCap = 'round';
    const branch = new Path2D('M0 0V-21M-6 -16L0 -11L6 -16');
    for (let i = 0; i < 6; i++) {
      ctx.stroke(branch);
      ctx.rotate(Math.PI / 3);
    }
  } else {
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 24);
    glow.addColorStop(0, color);
    glow.addColorStop(1, color + '00');
    ctx.fillStyle = glow;
    ctx.fillRect(-24, -24, 48, 48);
  }
  return image;
}

export function WinterSnow() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const layer = canvas.current!;
    const ctx = layer.getContext('2d');
    if (!ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const mist = sprite('#9cc0d7'), dust = sprite('#86b1cc');
    const ice = sprite('#7aa7c7', true), frost = sprite('#5f8fb1', true);
    const particles = Array.from({ length: 90 }, (_, i) => {
      // Interleave depths so even a phone's smaller sample has all three.
      const depth = (i * .618) % 1;
      const far = depth < .4, near = depth >= .67;
      return {
        image: far ? mist : !near ? dust : Math.random() < .5 ? ice : frost,
        radius: far ? between(1.2, 1.9) : near ? between(4, 9) : between(2, 3),
        speed: far ? between(14, 22) : near ? between(34, 46) : between(24, 34),
        sway: far ? between(10, 14) : near ? between(18, 26) : between(12, 18),
        parallax: far ? .05 : near ? .2 : .12,
        spin: near ? between(-.1, .1) : 0,
        phase: between(0, 2 * Math.PI),
        x: Math.random(), y: Math.random(),
      };
    });

    let width = 0, height = 0, count = 0, elapsed = 0;
    let frame = 0, last = 0, scroll = window.scrollY;
    const draw = (dt: number) => {
      const dy = window.scrollY - scroll;
      scroll = window.scrollY;
      elapsed += dt;
      const breeze = 9 * (Math.sin(elapsed * .37) + .4 * Math.sin(elapsed * .19 + 1.3)) / 1.4;
      ctx.clearRect(0, 0, width, height);
      ctx.globalAlpha = reduced.matches ? .65 : .82 * Math.min(elapsed / .7, 1);
      for (let i = 0; i < count; i++) {
        const p = particles[i];
        p.y += (dt * p.speed - dy * p.parallax) / (height + 20);
        if (p.y >= 1) p.x = Math.random();
        p.y -= Math.floor(p.y);
        p.x += dt * breeze * (.4 + 4 * p.parallax) / (width + 80);
        p.x -= Math.floor(p.x);
        const x = p.x * (width + 80) - 40 + p.sway * Math.sin(elapsed * .55 + p.phase);
        const y = p.y * (height + 20) - 10;
        const r = p.radius;
        ctx.save();
        ctx.translate(x, y);
        if (p.spin) ctx.rotate(p.phase + elapsed * p.spin);
        ctx.drawImage(p.image, -r, -r, r * 2, r * 2);
        ctx.restore();
      }
    };
    const tick = (now: number) => {
      if (now - last >= 1000 / 60 - 1) {
        draw(Math.min((now - last) / 1000, .05));
        last = now;
      }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      if (document.hidden) return;
      width = window.innerWidth;
      height = window.innerHeight;
      count = Math.min(width < 640 ? 30 : 90, Math.round(width * height / 16000));
      const density = Math.min(window.devicePixelRatio || 1, 2);
      layer.width = Math.round(width * density);
      layer.height = Math.round(height * density);
      ctx.scale(density, density);
      scroll = window.scrollY;
      draw(0);
      last = performance.now();
      if (!reduced.matches) frame = requestAnimationFrame(tick);
    };
    sync();
    window.addEventListener('resize', sync);
    document.addEventListener('visibilitychange', sync);
    reduced.addEventListener('change', sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', sync);
      document.removeEventListener('visibilitychange', sync);
      reduced.removeEventListener('change', sync);
    };
  }, []);

  return <canvas data-winter-snow="" ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-0 z-1 size-full mix-blend-multiply" />;
}
