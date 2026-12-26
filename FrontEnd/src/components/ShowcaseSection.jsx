import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ShoppingBag,
  Layers,
  Box,
  Globe,
  Rocket,
  GraduationCap,
  Database,
  Gamepad2,
  LayoutDashboard,
  Cpu,
  Zap,
  Briefcase,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = [
  {
    id: 'ecommerce',
    short: 'E-Commerce',
    title: 'E-Commerce Platforms',
    desc: 'High-speed storefronts with real-time cart, inventory sync & Stripe/SSLCommerz checkout.',
    stack: ['Next.js', 'Node.js', 'Stripe', 'Redis'],
    Icon: ShoppingBag,
    accent: '#f472b6',
  },
  {
    id: 'saas',
    short: 'SaaS',
    title: 'SaaS Dashboards',
    desc: 'Multi-tenant analytics, subscription billing, team permissions & scalable APIs.',
    stack: ['React.js', 'TypeScript', 'PostgreSQL', 'AWS'],
    Icon: Layers,
    accent: '#a78bfa',
  },
  {
    id: '3d-webgl',
    short: '3D & WebGL',
    title: '3D & WebGL Worlds',
    desc: 'Interactive Three.js scenes, custom shaders & 60 FPS GSAP scroll choreography.',
    stack: ['Three.js', 'GSAP', 'Tailwind', 'React.js'],
    Icon: Box,
    accent: '#c084fc',
  },
  {
    id: 'marketplace',
    short: 'Marketplace',
    title: 'Multi-Vendor Marketplaces',
    desc: 'Vendor dashboards, split payouts, order routing & sub-second catalog search.',
    stack: ['Next.js', 'MongoDB', 'Node.js', 'Docker'],
    Icon: Globe,
    accent: '#38bdf8',
  },
  {
    id: 'dropshipping',
    short: 'Dropshipping',
    title: 'Dropshipping Portals',
    desc: 'Automated supplier sync, live fulfillment tracking & webhook order pipelines.',
    stack: ['React.js', 'Node.js', 'Stripe', 'MongoDB'],
    Icon: Rocket,
    accent: '#fb923c',
  },
  {
    id: 'lms',
    short: 'LMS & Courses',
    title: 'LMS & Course Selling',
    desc: 'Adaptive video streaming, quizzes, certificates & automated student onboarding.',
    stack: ['Next.js', 'PostgreSQL', 'AWS', 'Stripe'],
    Icon: GraduationCap,
    accent: '#34d399',
  },
  {
    id: 'inventory',
    short: 'Inventory/POS',
    title: 'Inventory & POS Systems',
    desc: 'Real-time stock alerts, barcode billing, multi-branch sync & warehouse logs.',
    stack: ['React.js', 'Node.js', 'MongoDB', 'Redis'],
    Icon: Database,
    accent: '#60a5fa',
  },
  {
    id: 'gaming',
    short: 'Gaming',
    title: 'Gaming & Esports Hubs',
    desc: 'Live tournament brackets, real-time leaderboards & interactive match rooms.',
    stack: ['Three.js', 'GSAP', 'Node.js', 'Redis'],
    Icon: Gamepad2,
    accent: '#f87171',
  },
  {
    id: 'cms',
    short: 'Admin CMS',
    title: 'Custom Admin CMS',
    desc: 'Role-based content management with instant live publishing & audit trails.',
    stack: ['React.js', 'TypeScript', 'MongoDB', 'Tailwind'],
    Icon: LayoutDashboard,
    accent: '#fbbf24',
  },
  {
    id: 'ai-tools',
    short: 'AI Tools',
    title: 'AI & Automation Tools',
    desc: 'LLM-powered workflows, smart assistants, queues & scheduled background workers.',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Docker'],
    Icon: Cpu,
    accent: '#2dd4bf',
  },
  {
    id: 'landing',
    short: 'Landing',
    title: 'High-Converting Landing',
    desc: '99+ Lighthouse performance with bespoke interactive motion & lead capture.',
    stack: ['React.js', 'GSAP', 'Tailwind', 'Three.js'],
    Icon: Zap,
    accent: '#facc15',
  },
  {
    id: 'enterprise',
    short: 'Enterprise',
    title: 'Enterprise Web Portals',
    desc: 'Hardened cloud architecture with Docker, CI/CD & zero-downtime auto-scaling.',
    stack: ['TypeScript', 'PostgreSQL', 'Docker', 'AWS'],
    Icon: Briefcase,
    accent: '#818cf8',
  },
];

const TECH_STACK = [
  { name: 'TypeScript', color: '#3178C6', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
  { name: 'React.js', color: '#61DAFB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'Next.js', color: '#FFFFFF', icon: 'https://cdn.simpleicons.org/nextdotjs/FFFFFF' },
  { name: 'Tailwind', color: '#06B6D4', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'Three.js', color: '#FFFFFF', icon: 'https://cdn.simpleicons.org/threedotjs/FFFFFF' },
  { name: 'GSAP', color: '#88CE02', icon: 'https://cdn.simpleicons.org/greensock/88CE02' },
  { name: 'Node.js', color: '#5FA04E', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { name: 'MongoDB', color: '#47A248', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
  { name: 'PostgreSQL', color: '#4169E1', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  { name: 'Redis', color: '#FF4438', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg' },
  { name: 'Docker', color: '#2496ED', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { name: 'AWS', color: '#FF9900', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg' },
  { name: 'Stripe', color: '#635BFF', icon: 'https://cdn.simpleicons.org/stripe/635BFF' },
];

function createSoftParticleTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.35, 'rgba(233, 213, 255, 0.85)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export default function ShowcaseSection() {
  const sectionRef = useRef(null);
  const bgWrapRef = useRef(null);
  const orbitCanvasRef = useRef(null);
  const headerRef = useRef(null);
  const cardRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const activeIndexRef = useRef(0);
  activeIndexRef.current = activeIndex;

  // Auto-cycle spotlight continuously so the network stays alive 24/7
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CATEGORIES.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [isPaused]);

  // Subtle GSAP transition on the spotlight card whenever activeIndex changes
  useEffect(() => {
    if (!cardRef.current) return;
    gsap.fromTo(
      cardRef.current,
      { opacity: 0.4, y: 10 },
      { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
    );
  }, [activeIndex]);

  // 1. Three.js 3D Cosmic Particle Wave Background
  useEffect(() => {
    const section = sectionRef.current;
    const wrap = bgWrapRef.current;
    if (!section || !wrap) return;

    const width = wrap.clientWidth || window.innerWidth;
    const height = wrap.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06050c, 0.032);

    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 120);
    camera.position.set(0, 5.2, 18.5);
    camera.lookAt(0, -0.5, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    wrap.appendChild(renderer.domElement);

    const particleTex = createSoftParticleTexture();

    const cols = 52;
    const rows = 30;
    const totalWave = cols * rows;
    const wavePositions = new Float32Array(totalWave * 3);
    const waveColors = new Float32Array(totalWave * 3);

    const palette = [
      new THREE.Color('#c084fc'),
      new THREE.Color('#a855f7'),
      new THREE.Color('#e879f9'),
      new THREE.Color('#67e8f9'),
    ];

    let ptr = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        wavePositions[ptr * 3] = (c / (cols - 1) - 0.5) * 34;
        wavePositions[ptr * 3 + 1] = 0;
        wavePositions[ptr * 3 + 2] = (r / (rows - 1) - 0.5) * 22;
        const col = palette[(c + r) % palette.length];
        waveColors[ptr * 3] = col.r;
        waveColors[ptr * 3 + 1] = col.g;
        waveColors[ptr * 3 + 2] = col.b;
        ptr++;
      }
    }

    const waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute('position', new THREE.BufferAttribute(wavePositions, 3));
    waveGeo.setAttribute('color', new THREE.BufferAttribute(waveColors, 3));

    const waveMat = new THREE.PointsMaterial({
      size: 0.2,
      map: particleTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const wavePoints = new THREE.Points(waveGeo, waveMat);
    wavePoints.position.y = -2.3;
    scene.add(wavePoints);

    const clock = new THREE.Clock();
    let isVisible = true;
    let rafId = null;

    const animate = () => {
      if (!isVisible) {
        rafId = null;
        return;
      }
      const t = clock.getElapsedTime();
      const posAttr = waveGeo.attributes.position;
      const arr = posAttr.array;

      let idx = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = arr[idx * 3];
          const z = arr[idx * 3 + 2];
          arr[idx * 3 + 1] =
            Math.sin(x * 0.34 + t * 0.9) * 0.85 +
            Math.cos(z * 0.42 + t * 0.7) * 0.75;
          idx++;
        }
      }
      posAttr.needsUpdate = true;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      const w = wrap.clientWidth || window.innerWidth;
      const h = wrap.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !rafId) rafId = requestAnimationFrame(animate);
      },
      { rootMargin: '150px 0px' }
    );
    observer.observe(section);

    window.addEventListener('resize', handleResize);
    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      waveGeo.dispose();
      waveMat.dispose();
      particleTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === wrap) wrap.removeChild(renderer.domElement);
    };
  }, []);

  // 2. Always-Animating 3D Orbital Constellation Network Canvas
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = orbitCanvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    // Preload tech brand SVG icons
    const techIcons = TECH_STACK.map((t) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = t.icon;
      return { ...t, img };
    });

    let width = 0;
    let height = 0;
    let isVisible = true;
    let rafId = null;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width || 400;
      height = rect.height || 400;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawNode = (x, y, zNorm, radius, fill, stroke, glow) => {
      const scale = 0.72 + zNorm * 0.45;
      const r = radius * scale;
      ctx.save();
      if (glow) {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.4);
        g.addColorStop(0, glow);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      ctx.restore();
    };

    const start = performance.now();

    const render = (now) => {
      if (!isVisible) {
        rafId = null;
        return;
      }

      const t = (now - start) * 0.001;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const minDim = Math.min(width, height);
      const rxOuter = minDim * 0.42;
      const ryOuter = minDim * 0.24;
      const rxInner = minDim * 0.25;
      const ryInner = minDim * 0.14;

      const activeCat = CATEGORIES[activeIndexRef.current];

      // Draw tilted 3D elliptical orbit rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.14);

      // Outer orbit ring
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.22)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, rxOuter, ryOuter, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Inner orbit ring
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.18)';
      ctx.setLineDash([4, 8]);
      ctx.beginPath();
      ctx.ellipse(0, 0, rxInner, ryInner, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const cosTilt = Math.cos(-0.14);
      const sinTilt = Math.sin(-0.14);

      const toScreen = (ex, ey) => ({
        x: cx + ex * cosTilt - ey * sinTilt,
        y: cy + ex * sinTilt + ey * cosTilt,
      });

      // Compute 12 Outer Category Nodes
      const catNodes = CATEGORIES.map((cat, i) => {
        const ang = (i / CATEGORIES.length) * Math.PI * 2 + t * 0.16;
        const ex = Math.cos(ang) * rxOuter;
        const ey = Math.sin(ang) * ryOuter;
        const pt = toScreen(ex, ey);
        const zNorm = (Math.sin(ang) + 1) * 0.5; // 0 = back, 1 = front
        return { ...cat, ...pt, zNorm, isActive: i === activeIndexRef.current };
      });

      // Compute 13 Inner Tech Stack Nodes (counter-orbiting)
      const techNodes = techIcons.map((tech, i) => {
        const ang = (i / techIcons.length) * Math.PI * 2 - t * 0.24;
        const ex = Math.cos(ang) * rxInner;
        const ey = Math.sin(ang) * ryInner;
        const pt = toScreen(ex, ey);
        const zNorm = (Math.sin(ang) + 1) * 0.5;
        const isLinked = activeCat.stack.includes(tech.name);
        return { ...tech, ...pt, zNorm, isLinked };
      });

      const activeCatNode = catNodes[activeIndexRef.current];

      // Draw live glowing energy lines + traveling data pulses: Core -> Linked Techs -> Active Category
      techNodes.forEach((tn, idx) => {
        if (!tn.isLinked) return;

        // Core -> Tech
        ctx.save();
        ctx.strokeStyle = 'rgba(216, 180, 254, 0.45)';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(tn.x, tn.y);
        ctx.stroke();

        // Tech -> Active Category
        ctx.strokeStyle = activeCat.accent;
        ctx.globalAlpha = 0.65;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(tn.x, tn.y);
        ctx.lineTo(activeCatNode.x, activeCatNode.y);
        ctx.stroke();

        // Traveling energy pulse along Tech -> Active Category
        const p = (t * 0.85 + idx * 0.25) % 1;
        const px = tn.x + (activeCatNode.x - tn.x) * p;
        const py = tn.y + (activeCatNode.y - tn.y) * p;
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = Math.sin(p * Math.PI);
        ctx.beginPath();
        ctx.arc(px, py, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Central Power Core
      const corePulse = 0.85 + 0.15 * Math.sin(t * 3);
      drawNode(
        cx,
        cy,
        1,
        minDim * 0.062 * corePulse,
        '#1e0b42',
        'rgba(216, 180, 254, 0.85)',
        'rgba(168, 85, 247, 0.55)'
      );
      ctx.save();
      ctx.fillStyle = '#ffffff';
      ctx.font = `700 ${Math.max(9, Math.round(minDim * 0.025))}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('CORE', cx, cy);
      ctx.restore();

      // Draw all nodes sorted back-to-front by zNorm
      const allSorted = [
        ...techNodes.map((n) => ({ kind: 'tech', ...n })),
        ...catNodes.map((n) => ({ kind: 'cat', ...n })),
      ].sort((a, b) => a.zNorm - b.zNorm);

      allSorted.forEach((n) => {
        if (n.kind === 'tech') {
          const sz = (minDim < 380 ? 11 : 14) * (0.78 + n.zNorm * 0.35);
          drawNode(
            n.x,
            n.y,
            n.zNorm,
            sz * 0.85,
            n.isLinked ? '#240b52' : 'rgba(18, 8, 42, 0.85)',
            n.isLinked ? '#e9d5ff' : 'rgba(192, 132, 252, 0.25)',
            n.isLinked ? 'rgba(192, 132, 252, 0.5)' : null
          );
          if (n.img && n.img.complete && n.img.naturalWidth > 0) {
            ctx.save();
            ctx.globalAlpha = n.isLinked ? 1 : 0.45 + n.zNorm * 0.4;
            ctx.drawImage(n.img, n.x - sz * 0.5, n.y - sz * 0.5, sz, sz);
            ctx.restore();
          }
        } else {
          const baseR = n.isActive ? 9 : 4.5;
          drawNode(
            n.x,
            n.y,
            n.zNorm,
            baseR,
            n.isActive ? n.accent : 'rgba(216, 180, 254, 0.55)',
            n.isActive ? '#ffffff' : null,
            n.isActive ? `${n.accent}88` : null
          );
          if (n.isActive || n.zNorm > 0.55) {
            ctx.save();
            ctx.globalAlpha = n.isActive ? 1 : 0.35 + n.zNorm * 0.35;
            ctx.fillStyle = n.isActive ? '#ffffff' : '#d8b4fe';
            ctx.font = `${n.isActive ? 700 : 500} ${n.isActive ? 12 : 10}px "Space Grotesk", sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText(n.short, n.x, n.y - (n.isActive ? 16 : 10));
            ctx.restore();
          }
        }
      });

      rafId = requestAnimationFrame(render);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !rafId) rafId = requestAnimationFrame(render);
      },
      { rootMargin: '150px 0px' }
    );
    observer.observe(section);

    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      observer.disconnect();
    };
  }, []);

  // 3. GSAP Scroll-In-View Header Entrance
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !headerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.fromTo(
        headerRef.current.children,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.1, ease: 'power3.out' }
      );

      ScrollTrigger.create({
        trigger: section,
        start: 'top 78%',
        end: 'bottom 20%',
        onEnter: () => tl.restart(true),
        onEnterBack: () => tl.restart(true),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeCat = CATEGORIES[activeIndex];
  const ActiveIcon = activeCat.Icon;

  return (
    <section
      id="showcase"
      ref={sectionRef}
      aria-label="3D Orbital Tech & Solutions Network"
      className="relative w-full min-h-screen py-20 sm:py-24 bg-[#06050c] overflow-hidden flex flex-col justify-center"
    >
      {/* Atmospheric Glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 55% at 50% 50%, rgba(126, 34, 206, 0.18) 0%, rgba(76, 29, 149, 0.08) 45%, rgba(6, 5, 12, 0) 78%)',
          }}
        />
      </div>

      {/* Three.js 3D Cosmic Particle Wave Background */}
      <div
        ref={bgWrapRef}
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
        }}
      />

      <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-2xl mx-auto text-center mb-8 sm:mb-12">
          <p className="text-[11px] font-mono tracking-[0.32em] uppercase text-purple-300/80 mb-3 opacity-0">
            04. LIVE TECH CONSTELLATION
          </p>
          <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-white leading-tight mb-3 opacity-0">
            Always-On{' '}
            <span className="text-lavender-glow font-bold">3D Solutions Network</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300/75 opacity-0">
            13 core technologies orbiting 12 production website architectures in real time.
          </p>
        </div>

        {/* Clean 2-Column Stage: Left 3D Orbital Constellation + Right Active Spotlight Card */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Left: Always-Animating 3D Orbital Network Canvas */}
          <div className="lg:col-span-7 relative h-[320px] sm:h-[400px] lg:h-[440px]">
            <canvas
              ref={orbitCanvasRef}
              className="w-full h-full block"
              aria-label="Animated 3D Orbital Tech & Category Constellation"
            />
          </div>

          {/* Right: Clean Single Spotlight Card + 12 Category Switcher */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div
              ref={cardRef}
              className="rounded-3xl p-6 sm:p-7 bg-[#0f0624]/85 backdrop-blur-xl border border-purple-300/25 shadow-[0_20px_60px_rgba(6,5,12,0.7)]"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span
                    className="w-10 h-10 rounded-2xl flex items-center justify-center border border-white/15"
                    style={{ backgroundColor: `${activeCat.accent}22` }}
                  >
                    <ActiveIcon className="w-5 h-5" style={{ color: activeCat.accent }} />
                  </span>
                  <span className="text-[11px] font-mono tracking-[0.22em] uppercase text-purple-200/75">
                    Category {String(activeIndex + 1).padStart(2, '0')} / 12
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous category"
                    onClick={() =>
                      setActiveIndex((prev) => (prev - 1 + CATEGORIES.length) % CATEGORIES.length)
                    }
                    className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-purple-200 hover:text-white hover:border-purple-300/50 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next category"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % CATEGORIES.length)}
                    className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-purple-200 hover:text-white hover:border-purple-300/50 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
                {activeCat.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300/80 leading-relaxed mb-5">
                {activeCat.desc}
              </p>

              <div className="pt-4 border-t border-white/10">
                <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-purple-300/70 mb-2.5">
                  Connected Stack Pipeline
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeCat.stack.map((techName) => {
                    const techObj = TECH_STACK.find((t) => t.name === techName);
                    return (
                      <div
                        key={techName}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.05] border border-purple-300/25"
                      >
                        {techObj && (
                          <img
                            src={techObj.icon}
                            alt={techName}
                            className="w-4 h-4 object-contain"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        )}
                        <span className="text-xs font-medium text-white">{techName}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Clean 12-Category Pill Selector */}
            <div className="flex flex-wrap gap-1.5 justify-center lg:justify-start">
              {CATEGORIES.map((cat, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-mono tracking-wider uppercase border transition-all duration-200 ${
                      active
                        ? 'bg-purple-500/30 border-purple-300/70 text-white'
                        : 'bg-white/[0.03] border-white/10 text-purple-200/60 hover:text-white hover:border-purple-300/35'
                    }`}
                  >
                    {cat.short}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
