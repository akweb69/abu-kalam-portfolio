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
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const LEFT_CATEGORIES = [
  {
    id: 'ecommerce',
    title: 'E-Commerce Platforms',
    stack: ['Next.js', 'Node.js', 'Stripe', 'Redis'],
    Icon: ShoppingBag,
    accent: '#f472b6',
  },
  {
    id: 'saas',
    title: 'SaaS Dashboards',
    stack: ['React.js', 'TypeScript', 'PostgreSQL', 'AWS'],
    Icon: Layers,
    accent: '#a78bfa',
  },
  {
    id: '3d-webgl',
    title: '3D & WebGL Worlds',
    stack: ['Three.js', 'GSAP', 'Tailwind', 'React.js'],
    Icon: Box,
    accent: '#c084fc',
  },
  {
    id: 'marketplace',
    title: 'Multi-Vendor Marketplaces',
    stack: ['Next.js', 'MongoDB', 'Node.js', 'Docker'],
    Icon: Globe,
    accent: '#38bdf8',
  },
  {
    id: 'dropshipping',
    title: 'Dropshipping Portals',
    stack: ['React.js', 'Node.js', 'Stripe', 'MongoDB'],
    Icon: Rocket,
    accent: '#fb923c',
  },
  {
    id: 'lms',
    title: 'LMS & Course Selling',
    stack: ['Next.js', 'PostgreSQL', 'AWS', 'Stripe'],
    Icon: GraduationCap,
    accent: '#34d399',
  },
];

const RIGHT_CATEGORIES = [
  {
    id: 'inventory',
    title: 'Inventory & POS Systems',
    stack: ['React.js', 'Node.js', 'MongoDB', 'Redis'],
    Icon: Database,
    accent: '#60a5fa',
  },
  {
    id: 'gaming',
    title: 'Gaming & Esports Hubs',
    stack: ['Three.js', 'GSAP', 'Node.js', 'Redis'],
    Icon: Gamepad2,
    accent: '#f87171',
  },
  {
    id: 'cms',
    title: 'Custom Admin CMS',
    stack: ['React.js', 'TypeScript', 'MongoDB', 'Tailwind'],
    Icon: LayoutDashboard,
    accent: '#fbbf24',
  },
  {
    id: 'ai-tools',
    title: 'AI & Automation Tools',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Docker'],
    Icon: Cpu,
    accent: '#2dd4bf',
  },
  {
    id: 'landing',
    title: 'High-Converting Landing',
    stack: ['React.js', 'GSAP', 'Tailwind', 'Three.js'],
    Icon: Zap,
    accent: '#facc15',
  },
  {
    id: 'enterprise',
    title: 'Enterprise Web Portals',
    stack: ['TypeScript', 'PostgreSQL', 'Docker', 'AWS'],
    Icon: Briefcase,
    accent: '#818cf8',
  },
];

const CORE_TECH_STACK = [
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
  const canvasWrapRef = useRef(null);
  const headerRef = useRef(null);
  const networkWrapRef = useRef(null);
  const coreRef = useRef(null);
  const nodeRefs = useRef({});

  const [hoveredCat, setHoveredCat] = useState(null);
  const [hoveredTech, setHoveredTech] = useState(null);
  const [lines, setLines] = useState({ width: 1000, height: 600, paths: [] });

  // 1. Three.js 3D Animated Cosmic Particle Wave Background
  useEffect(() => {
    const section = sectionRef.current;
    const wrap = canvasWrapRef.current;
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

    const cols = 60;
    const rows = 34;
    const totalWave = cols * rows;
    const wavePositions = new Float32Array(totalWave * 3);
    const waveColors = new Float32Array(totalWave * 3);

    const palette = [
      new THREE.Color('#c084fc'),
      new THREE.Color('#a855f7'),
      new THREE.Color('#e879f9'),
      new THREE.Color('#67e8f9'),
    ];

    const spanX = 34;
    const spanZ = 22;
    let ptr = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        wavePositions[ptr * 3] = (c / (cols - 1) - 0.5) * spanX;
        wavePositions[ptr * 3 + 1] = 0;
        wavePositions[ptr * 3 + 2] = (r / (rows - 1) - 0.5) * spanZ;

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
      size: 0.22,
      map: particleTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const wavePoints = new THREE.Points(waveGeo, waveMat);
    wavePoints.position.y = -2.2;
    scene.add(wavePoints);

    const starCount = 340;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 42;
      starPositions[i * 3 + 1] = Math.random() * 18 - 4;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 28;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.15,
      map: particleTex,
      color: 0xe9d5ff,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    const mouse = { tx: 0, ty: 0, sx: 0, sy: 0 };
    const onPointerMove = (e) => {
      const cx = e.touches ? e.touches[0]?.clientX : e.clientX;
      const cy = e.touches ? e.touches[0]?.clientY : e.clientY;
      if (cx == null || cy == null) return;
      mouse.tx = (cx / window.innerWidth - 0.5) * 2;
      mouse.ty = (cy / window.innerHeight - 0.5) * 2;
    };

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
            Math.sin(x * 0.34 + t * 0.95) * 0.9 +
            Math.cos(z * 0.42 + t * 0.75) * 0.8 +
            Math.sin((x + z) * 0.22 - t * 0.6) * 0.42;
          idx++;
        }
      }
      posAttr.needsUpdate = true;

      starField.rotation.y = t * 0.025;

      mouse.sx += (mouse.tx - mouse.sx) * 0.04;
      mouse.sy += (mouse.ty - mouse.sy) * 0.04;
      camera.position.x = mouse.sx * 2.0;
      camera.position.y = 5.2 - mouse.sy * 1.0;
      camera.lookAt(0, -0.5, 0);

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
        if (isVisible && !rafId) {
          rafId = requestAnimationFrame(animate);
        }
      },
      { rootMargin: '150px 0px' }
    );
    observer.observe(section);

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });

    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('touchmove', onPointerMove);
      waveGeo.dispose();
      waveMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      particleTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === wrap) {
        wrap.removeChild(renderer.domElement);
      }
    };
  }, []);

  // 2. Compute Live SVG Bezier Network Connections from Central Core to all 12 Category Nodes
  useEffect(() => {
    const wrap = networkWrapRef.current;
    const core = coreRef.current;
    if (!wrap || !core) return;

    const computeLines = () => {
      if (window.innerWidth < 1024) {
        setLines((prev) => (prev.paths.length ? { width: 1, height: 1, paths: [] } : prev));
        return;
      }

      const wrapRect = wrap.getBoundingClientRect();
      const coreRect = core.getBoundingClientRect();
      const cx = coreRect.left - wrapRect.left + coreRect.width / 2;
      const cy = coreRect.top - wrapRect.top + coreRect.height / 2;

      const allCats = [...LEFT_CATEGORIES, ...RIGHT_CATEGORIES];
      const paths = [];

      allCats.forEach((cat) => {
        const el = nodeRefs.current[cat.id];
        if (!el) return;
        const r = el.getBoundingClientRect();
        const isLeft = LEFT_CATEGORIES.some((c) => c.id === cat.id);
        const ex = isLeft ? r.right - wrapRect.left : r.left - wrapRect.left;
        const ey = r.top - wrapRect.top + r.height / 2;

        const sx = isLeft ? cx - coreRect.width * 0.36 : cx + coreRect.width * 0.36;
        const midX = (sx + ex) / 2;

        paths.push({
          id: cat.id,
          accent: cat.accent,
          stack: cat.stack,
          d: `M ${sx.toFixed(1)} ${cy.toFixed(1)} C ${midX.toFixed(1)} ${cy.toFixed(1)}, ${midX.toFixed(1)} ${ey.toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`,
        });
      });

      setLines({
        width: Math.max(1, Math.round(wrapRect.width)),
        height: Math.max(1, Math.round(wrapRect.height)),
        paths,
      });
    };

    computeLines();
    const ro = new ResizeObserver(computeLines);
    ro.observe(wrap);
    window.addEventListener('resize', computeLines);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', computeLines);
    };
  }, []);

  // 3. GSAP Scroll-In-View Choreography (replays on every entry)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });

      if (headerRef.current) {
        tl.fromTo(
          headerRef.current.children,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.1, ease: 'power3.out' },
          0
        );
      }

      if (coreRef.current) {
        tl.fromTo(
          coreRef.current,
          { opacity: 0, scale: 0.85 },
          { opacity: 1, scale: 1, duration: 0.75, ease: 'back.out(1.4)' },
          0.2
        );
      }

      const nodes = section.querySelectorAll('.net-cat-node');
      if (nodes.length > 0) {
        tl.fromTo(
          nodes,
          { opacity: 0, y: 18, scale: 0.94 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            stagger: 0.05,
            ease: 'power3.out',
          },
          0.3
        );
      }

      ScrollTrigger.create({
        trigger: section,
        start: 'top 78%',
        end: 'bottom 20%',
        onEnter: () => tl.restart(true),
        onEnterBack: () => tl.restart(true),
      });

      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        onLeave: () => tl.pause(0),
        onLeaveBack: () => tl.pause(0),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const isCatHighlighted = (cat) => {
    if (hoveredCat) return hoveredCat === cat.id;
    if (hoveredTech) return cat.stack.includes(hoveredTech);
    return false;
  };

  const handleCardTilt = (e, el) => {
    const rect = el.getBoundingClientRect();
    const rx = ((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * -7;
    const ry = ((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 7;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
  };

  const handleCardReset = (el) => {
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <section
      id="showcase"
      ref={sectionRef}
      aria-label="Tech Stack & Website Categories Network"
      className="relative w-full min-h-screen py-20 sm:py-24 bg-[#06050c] overflow-hidden flex flex-col justify-center"
    >
      {/* Atmospheric Lavender / Indigo Glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 55% at 50% 50%, rgba(126, 34, 206, 0.2) 0%, rgba(76, 29, 149, 0.1) 42%, rgba(6, 5, 12, 0) 78%)',
          }}
        />
        <div className="absolute top-[15%] left-[12%] w-[440px] h-[440px] rounded-full bg-purple-700/15 blur-[140px]" />
        <div className="absolute bottom-[10%] right-[12%] w-[480px] h-[380px] rounded-full bg-indigo-700/15 blur-[140px]" />
      </div>

      {/* Three.js 3D Animated Cosmic Particle Wave Canvas */}
      <div
        ref={canvasWrapRef}
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
        }}
      />

      {/* Foreground Networking Architecture */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <p className="text-[11px] font-mono tracking-[0.34em] uppercase text-purple-300/80 mb-3 opacity-0">
            04. TECH ECOSYSTEM &amp; SOLUTIONS
          </p>
          <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-white leading-tight mb-3 opacity-0">
            Connected Tech Stack &amp;{' '}
            <span className="text-lavender-glow font-bold">12 Web Architectures</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300/75 max-w-xl mx-auto opacity-0">
            Hover any technology or category node to trace the live full-stack architecture powering each solution.
          </p>
        </div>

        {/* 3D Interactive Networking Hub */}
        <div
          ref={networkWrapRef}
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center"
        >
          {/* SVG Bezier Energy Lines (Desktop) */}
          {lines.paths.length > 0 && (
            <svg
              aria-hidden="true"
              width={lines.width}
              height={lines.height}
              viewBox={`0 0 ${lines.width} ${lines.height}`}
              className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
            >
              {lines.paths.map((p) => {
                const active =
                  hoveredCat === p.id || (hoveredTech && p.stack.includes(hoveredTech));
                return (
                  <g key={p.id}>
                    <path
                      d={p.d}
                      fill="none"
                      stroke={active ? p.accent : 'rgba(192, 132, 252, 0.2)'}
                      strokeWidth={active ? 2.4 : 1.2}
                      className="transition-all duration-300"
                    />
                    {active && (
                      <path
                        d={p.d}
                        fill="none"
                        stroke={p.accent}
                        strokeWidth="6"
                        opacity="0.25"
                        style={{ filter: 'blur(4px)' }}
                      />
                    )}
                    <circle r={active ? 3.5 : 2} fill={active ? '#ffffff' : p.accent} opacity={active ? 1 : 0.65}>
                      <animateMotion
                        dur={active ? '1.4s' : '3.6s'}
                        repeatCount="indefinite"
                        path={p.d}
                      />
                    </circle>
                  </g>
                );
              })}
            </svg>
          )}

          {/* Left Wing: 6 Website Category Nodes */}
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3 relative z-10 order-2 lg:order-1">
            {LEFT_CATEGORIES.map((cat) => {
              const Icon = cat.Icon;
              const active = isCatHighlighted(cat);
              return (
                <div
                  key={cat.id}
                  ref={(el) => {
                    nodeRefs.current[cat.id] = el;
                  }}
                  onMouseEnter={() => setHoveredCat(cat.id)}
                  onMouseLeave={(e) => {
                    setHoveredCat(null);
                    handleCardReset(e.currentTarget);
                  }}
                  onMouseMove={(e) => handleCardTilt(e, e.currentTarget)}
                  className={`net-cat-node group relative rounded-2xl p-3 sm:p-3.5 bg-[#100626]/80 backdrop-blur-md border transition-all duration-300 cursor-pointer ${
                    active
                      ? 'border-purple-300/70 shadow-[0_0_28px_rgba(168,85,247,0.35)]'
                      : 'border-purple-300/15 hover:border-purple-300/45'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border border-white/10"
                      style={{ backgroundColor: `${cat.accent}18` }}
                    >
                      <Icon className="w-4 h-4" style={{ color: cat.accent }} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-sm font-semibold text-white truncate">
                        {cat.title}
                      </h3>
                      <p className="text-[10px] font-mono text-purple-200/60 truncate">
                        {cat.stack.join(' • ')}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Center Power Core: 12 Interactive Tech Stack Logo Nodes */}
          <div className="lg:col-span-4 flex justify-center relative z-20 order-1 lg:order-2">
            <div
              ref={coreRef}
              className="relative w-full max-w-[360px] rounded-3xl p-5 sm:p-6 bg-[#0d0521]/85 backdrop-blur-xl border border-purple-300/30 shadow-[0_0_60px_rgba(126,34,206,0.28)] text-center"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-300/30 mb-3">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-purple-200">
                  Full-Stack Power Core
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight mb-4">
                Core Technologies
              </h3>

              <div className="grid grid-cols-4 gap-2.5">
                {CORE_TECH_STACK.map((tech) => {
                  const activeByCat =
                    hoveredCat &&
                    [...LEFT_CATEGORIES, ...RIGHT_CATEGORIES]
                      .find((c) => c.id === hoveredCat)
                      ?.stack.includes(tech.name);
                  const active = hoveredTech === tech.name || activeByCat;

                  return (
                    <button
                      key={tech.name}
                      type="button"
                      onMouseEnter={() => setHoveredTech(tech.name)}
                      onMouseLeave={() => setHoveredTech(null)}
                      title={tech.name}
                      className={`group flex flex-col items-center justify-center gap-1.5 p-2 rounded-xl border transition-all duration-300 ${
                        active
                          ? 'bg-purple-500/25 border-purple-300/70 scale-105 shadow-[0_0_18px_rgba(192,132,252,0.4)]'
                          : 'bg-white/[0.03] border-white/10 hover:border-purple-300/40 hover:bg-white/[0.06]'
                      }`}
                    >
                      <img
                        src={tech.icon}
                        alt={tech.name}
                        loading="lazy"
                        className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                      <span className="text-[9px] font-mono text-purple-100/80 truncate w-full">
                        {tech.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Wing: 6 Website Category Nodes */}
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3 relative z-10 order-3">
            {RIGHT_CATEGORIES.map((cat) => {
              const Icon = cat.Icon;
              const active = isCatHighlighted(cat);
              return (
                <div
                  key={cat.id}
                  ref={(el) => {
                    nodeRefs.current[cat.id] = el;
                  }}
                  onMouseEnter={() => setHoveredCat(cat.id)}
                  onMouseLeave={(e) => {
                    setHoveredCat(null);
                    handleCardReset(e.currentTarget);
                  }}
                  onMouseMove={(e) => handleCardTilt(e, e.currentTarget)}
                  className={`net-cat-node group relative rounded-2xl p-3 sm:p-3.5 bg-[#100626]/80 backdrop-blur-md border transition-all duration-300 cursor-pointer ${
                    active
                      ? 'border-purple-300/70 shadow-[0_0_28px_rgba(168,85,247,0.35)]'
                      : 'border-purple-300/15 hover:border-purple-300/45'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border border-white/10"
                      style={{ backgroundColor: `${cat.accent}18` }}
                    >
                      <Icon className="w-4 h-4" style={{ color: cat.accent }} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-sm font-semibold text-white truncate">
                        {cat.title}
                      </h3>
                      <p className="text-[10px] font-mono text-purple-200/60 truncate">
                        {cat.stack.join(' • ')}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
