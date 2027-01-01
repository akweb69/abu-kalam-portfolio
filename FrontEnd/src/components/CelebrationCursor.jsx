import React, { useEffect, useRef } from 'react';

const CONFETTI_COLORS = [
  '#a855f7', // purple-500
  '#7c3aed', // violet-600
  '#6366f1', // indigo-500
  '#c084fc', // purple-400
  '#e879f9', // fuchsia-400
  '#ec4899', // pink-500
  '#818cf8', // indigo-400
  '#f0abfc', // fuchsia-300
];

const SHAPES = ['rect', 'ribbon', 'circle', 'diamond'];

function createParticle(x, y, isBurst = false) {
  const angle = isBurst
    ? Math.random() * Math.PI * 2
    : Math.random() * Math.PI * 2;
  const speed = isBurst
    ? 2.4 + Math.random() * 6.2
    : 0.6 + Math.random() * 2.2;

  return {
    x,
    y,
    vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 0.8,
    vy: Math.sin(angle) * speed - (isBurst ? 2.2 : 0.7),
    size: isBurst ? 4 + Math.random() * 6 : 3.5 + Math.random() * 5,
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.24,
    tilt: Math.random() * Math.PI * 2,
    tiltSpeed: 0.08 + Math.random() * 0.14,
    gravity: isBurst ? 0.14 : 0.08,
    drag: 0.975,
    alpha: 1,
    decay: isBurst ? 0.013 + Math.random() * 0.008 : 0.016 + Math.random() * 0.01,
  };
}

export default function CelebrationCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles = [];
    let rafId = null;
    let lastSpawnTime = 0;
    let lastX = null;
    let lastY = null;

    const renderLoop = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.tilt += p.tiltSpeed;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02 || p.y > height + 30) {
          particles.splice(i, 1);
          continue;
        }

        const scaleY = Math.cos(p.tilt);
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(1, Math.abs(scaleY) < 0.15 ? 0.15 : scaleY);
        ctx.fillStyle = p.color;

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'diamond') {
          const r = p.size * 0.55;
          ctx.beginPath();
          ctx.moveTo(0, -r);
          ctx.lineTo(r * 0.75, 0);
          ctx.lineTo(0, r);
          ctx.lineTo(-r * 0.75, 0);
          ctx.closePath();
          ctx.fill();
        } else if (p.shape === 'ribbon') {
          ctx.fillRect(-p.size * 0.85, -p.size * 0.22, p.size * 1.7, p.size * 0.44);
        } else {
          ctx.fillRect(-p.size * 0.5, -p.size * 0.38, p.size, p.size * 0.76);
        }

        ctx.restore();
      }

      if (particles.length > 0) {
        rafId = requestAnimationFrame(renderLoop);
      } else {
        rafId = null;
      }
    };

    const ensureLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(renderLoop);
      }
    };

    const onPointerMove = (e) => {
      const now = performance.now();
      const dx = lastX === null ? 99 : e.clientX - lastX;
      const dy = lastY === null ? 99 : e.clientY - lastY;
      const dist = Math.hypot(dx, dy);

      if (dist > 5 && now - lastSpawnTime > 16) {
        const count = dist > 28 ? 3 : 2;
        for (let i = 0; i < count; i++) {
          if (particles.length < 220) {
            particles.push(createParticle(e.clientX, e.clientY, false));
          }
        }
        lastSpawnTime = now;
        lastX = e.clientX;
        lastY = e.clientY;
        ensureLoop();
      }
    };

    const onPointerDown = (e) => {
      for (let i = 0; i < 24; i++) {
        if (particles.length < 260) {
          particles.push(createParticle(e.clientX, e.clientY, true));
        }
      }
      ensureLoop();
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[9999] pointer-events-none"
    />
  );
}
