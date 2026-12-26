import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layers } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* ============================================================================
   12 Left Tech Stacks (Frontend, 3D & Motion)
   ============================================================================ */
const LEFT_TECH_STACK = [
  { id: 'typescript', name: 'TypeScript', role: 'Strict Type-Safe Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
  { id: 'javascript', name: 'JavaScript ES2025', role: 'Core Web Runtime', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { id: 'react', name: 'React.js', role: 'Component UI Engine', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { id: 'nextjs', name: 'Next.js', role: 'SSR & App Router', icon: 'https://cdn.simpleicons.org/nextdotjs/FFFFFF' },
  { id: 'tailwind', name: 'Tailwind CSS', role: 'Utility Design System', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { id: 'threejs', name: 'Three.js', role: '3D WebGL Scenes', icon: 'https://cdn.simpleicons.org/threedotjs/FFFFFF' },
  { id: 'gsap', name: 'GSAP Motion', role: '60 FPS Scroll Timelines', icon: 'https://cdn.simpleicons.org/greensock/88CE02' },
  { id: 'redux', name: 'Redux Toolkit', role: 'Global State Engine', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg' },
  { id: 'vite', name: 'Vite', role: 'Ultra-Fast Bundler', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg' },
  { id: 'html5', name: 'HTML5 & CSS3', role: 'Semantic Core Web', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
  { id: 'framer', name: 'Framer Motion', role: 'Fluid UI Transitions', icon: 'https://cdn.simpleicons.org/framer/FFFFFF' },
  { id: 'webgl', name: 'GLSL Shaders', role: 'Custom GPU Visuals', icon: 'https://cdn.simpleicons.org/webgl/990000' },
];

/* ============================================================================
   12 Right Tech Stacks (Backend, Databases, Cloud & DevOps)
   ============================================================================ */
const RIGHT_TECH_STACK = [
  { id: 'nodejs', name: 'Node.js', role: 'Event-Driven Backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { id: 'express', name: 'Express.js', role: 'REST API Framework', icon: 'https://cdn.simpleicons.org/express/FFFFFF' },
  { id: 'nestjs', name: 'NestJS', role: 'Modular Enterprise API', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg' },
  { id: 'graphql', name: 'GraphQL', role: 'Typed Query Layer', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg' },
  { id: 'socketio', name: 'Socket.io', role: 'Real-Time WebSockets', icon: 'https://cdn.simpleicons.org/socketdotio/FFFFFF' },
  { id: 'mongodb', name: 'MongoDB', role: 'NoSQL Document DB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
  { id: 'postgresql', name: 'PostgreSQL', role: 'Relational SQL Engine', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  { id: 'prisma', name: 'Prisma ORM', role: 'Type-Safe DB Client', icon: 'https://cdn.simpleicons.org/prisma/FFFFFF' },
  { id: 'redis', name: 'Redis', role: 'In-Memory Caching', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg' },
  { id: 'docker', name: 'Docker', role: 'Containerized Deploys', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { id: 'aws', name: 'AWS & Cloudflare', role: 'Global Edge Cloud', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg' },
  { id: 'stripe', name: 'Stripe & CI/CD', role: 'Payments & Automation', icon: 'https://cdn.simpleicons.org/stripe/635BFF' },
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
  const headerRef = useRef(null);
  const treeWrapRef = useRef(null);
  const coreCardRef = useRef(null);
  const rowRefs = useRef({});

  // Cycles 0..23 continuously across Left (0..11) and Right (12..23)
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [treeGeo, setTreeGeo] = useState({ width: 1000, height: 600, paths: [] });

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % 24);
    }, 1800);
    return () => clearInterval(timer);
  }, [isPaused]);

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
      opacity: 0.5,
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

  // 2. Compute Symmetrical Bezier Branches from Center Core to Left 12 + Right 12 Tech Rows
  useEffect(() => {
    const wrap = treeWrapRef.current;
    const core = coreCardRef.current;
    if (!wrap || !core) return;

    const computeBranches = () => {
      if (window.innerWidth < 1024) {
        setTreeGeo((prev) => (prev.paths.length ? { width: 1, height: 1, paths: [] } : prev));
        return;
      }

      const wrapRect = wrap.getBoundingClientRect();
      const coreRect = core.getBoundingClientRect();
      const coreLeftX = coreRect.left - wrapRect.left;
      const coreRightX = coreRect.right - wrapRect.left;
      const coreCenterY = coreRect.top - wrapRect.top + coreRect.height / 2;

      const paths = [];

      LEFT_TECH_STACK.forEach((tech, idx) => {
        const el = rowRefs.current[tech.id];
        if (!el) return;
        const r = el.getBoundingClientRect();
        const ex = r.right - wrapRect.left;
        const ey = r.top - wrapRect.top + r.height / 2;
        const cx1 = coreLeftX + (ex - coreLeftX) * 0.48;
        const cx2 = coreLeftX + (ex - coreLeftX) * 0.52;
        paths.push({
          id: tech.id,
          globalIdx: idx,
          d: `M ${coreLeftX.toFixed(1)} ${coreCenterY.toFixed(1)} C ${cx1.toFixed(1)} ${coreCenterY.toFixed(1)}, ${cx2.toFixed(1)} ${ey.toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`,
        });
      });

      RIGHT_TECH_STACK.forEach((tech, idx) => {
        const el = rowRefs.current[tech.id];
        if (!el) return;
        const r = el.getBoundingClientRect();
        const ex = r.left - wrapRect.left;
        const ey = r.top - wrapRect.top + r.height / 2;
        const cx1 = coreRightX + (ex - coreRightX) * 0.48;
        const cx2 = coreRightX + (ex - coreRightX) * 0.52;
        paths.push({
          id: tech.id,
          globalIdx: 12 + idx,
          d: `M ${coreRightX.toFixed(1)} ${coreCenterY.toFixed(1)} C ${cx1.toFixed(1)} ${coreCenterY.toFixed(1)}, ${cx2.toFixed(1)} ${ey.toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`,
        });
      });

      setTreeGeo({
        width: Math.max(1, Math.round(wrapRect.width)),
        height: Math.max(1, Math.round(wrapRect.height)),
        paths,
      });
    };

    computeBranches();
    const ro = new ResizeObserver(computeBranches);
    ro.observe(wrap);
    window.addEventListener('resize', computeBranches);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', computeBranches);
    };
  }, []);

  // 3. GSAP Scroll-In-View Sequential Entrance
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });

      if (headerRef.current) {
        tl.fromTo(
          headerRef.current.children,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' },
          0
        );
      }

      if (coreCardRef.current) {
        tl.fromTo(
          coreCardRef.current,
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.4)' },
          0.18
        );
      }

      const leftRows = section.querySelectorAll('.tech-row-left');
      const rightRows = section.querySelectorAll('.tech-row-right');

      if (leftRows.length > 0) {
        tl.fromTo(
          leftRows,
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.45, stagger: 0.035, ease: 'power3.out' },
          0.25
        );
      }

      if (rightRows.length > 0) {
        tl.fromTo(
          rightRows,
          { opacity: 0, x: 20 },
          { opacity: 1, x: 0, duration: 0.45, stagger: 0.035, ease: 'power3.out' },
          0.25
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

  return (
    <section
      id="showcase"
      ref={sectionRef}
      aria-label="24 Tech Stack Symmetrical Network"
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

      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
          <p className="text-[11px] font-mono tracking-[0.32em] uppercase text-purple-300/80 mb-2.5 opacity-0">
            04. TECHNOLOGY STACK
          </p>
          <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-white leading-tight mb-2.5 opacity-0">
            Full-Stack{' '}
            <span className="text-lavender-glow font-bold">24 Tech Network</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300/75 opacity-0">
            12 Frontend &amp; 3D technologies paired with 12 Backend, Database &amp; Cloud systems.
          </p>
        </div>

        {/* Symmetrical Tree Network: 12 Left Techs <-> Center Core <-> 12 Right Techs */}
        <div
          ref={treeWrapRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative grid grid-cols-1 lg:grid-cols-[1fr_240px_1fr] gap-5 lg:gap-14 items-center"
        >
          {/* SVG Bezier Tree Branches (Desktop) */}
          {treeGeo.paths.length > 0 && (
            <svg
              aria-hidden="true"
              width={treeGeo.width}
              height={treeGeo.height}
              viewBox={`0 0 ${treeGeo.width} ${treeGeo.height}`}
              className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
            >
              {treeGeo.paths.map((p) => {
                const isActive = p.globalIdx === activeIndex;
                return (
                  <g key={p.id}>
                    <path
                      d={p.d}
                      fill="none"
                      stroke={isActive ? '#c084fc' : 'rgba(192, 132, 252, 0.16)'}
                      strokeWidth={isActive ? 2.4 : 1.2}
                      className="transition-all duration-300"
                    />
                    {isActive && (
                      <>
                        <path
                          d={p.d}
                          fill="none"
                          stroke="#a855f7"
                          strokeWidth="7"
                          opacity="0.25"
                          style={{ filter: 'blur(4px)' }}
                        />
                        <circle r="3.2" fill="#ffffff">
                          <animateMotion dur="1.1s" repeatCount="indefinite" path={p.d} />
                        </circle>
                      </>
                    )}
                  </g>
                );
              })}
            </svg>
          )}

          {/* Left Column: 12 Tech Stack Rows */}
          <div className="relative z-10 flex flex-col gap-2 order-2 lg:order-1">
            {LEFT_TECH_STACK.map((tech, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={tech.id}
                  type="button"
                  ref={(el) => {
                    rowRefs.current[tech.id] = el;
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`tech-row-left w-full text-left flex items-center justify-between gap-3 px-3.5 py-2 rounded-2xl border backdrop-blur-md transition-all duration-300 ${
                    isActive
                      ? 'bg-purple-500/15 border-purple-300/70 shadow-[0_0_24px_rgba(168,85,247,0.24)]'
                      : 'bg-[#0d0521]/75 border-white/10 hover:border-purple-300/40'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                        isActive
                          ? 'bg-purple-500/30 border-purple-300/60'
                          : 'bg-white/[0.04] border-white/10'
                      }`}
                    >
                      <img
                        src={tech.icon}
                        alt={tech.name}
                        loading="lazy"
                        className="w-4 h-4 object-contain"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-semibold text-white truncate">
                        {tech.name}
                      </h4>
                      <p className="text-[10px] font-mono text-purple-200/60 truncate">
                        {tech.role}
                      </p>
                    </div>
                  </div>

                  <span className="relative flex items-center justify-center w-3.5 h-3.5 shrink-0">
                    {isActive && (
                      <span className="absolute w-3 h-3 rounded-full bg-purple-400/40 animate-ping" />
                    )}
                    <span
                      className={`w-2 h-2 rounded-full transition-colors ${
                        isActive ? 'bg-purple-300' : 'bg-white/20'
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Center Core Card */}
          <div className="relative z-20 flex justify-center order-1 lg:order-2">
            <div
              ref={coreCardRef}
              className="w-full max-w-[260px] lg:max-w-none rounded-3xl p-6 bg-[#11062b]/92 backdrop-blur-xl border border-purple-300/40 shadow-[0_20px_60px_rgba(107,33,168,0.32)] text-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-300/40 flex items-center justify-center mx-auto mb-4">
                <Layers className="w-6 h-6 text-purple-200" />
              </div>

              <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-purple-300/80 mb-1.5">
                CORE ENGINE
              </p>
              <h3 className="text-xl font-bold text-white tracking-tight mb-2">
                Tech Stack
              </h3>
              <p className="text-[11px] text-slate-300/75 leading-relaxed mb-4">
                24 Production Technologies
              </p>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-300/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-mono tracking-wider uppercase text-purple-200">
                  12 Left • 12 Right
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: 12 Tech Stack Rows */}
          <div className="relative z-10 flex flex-col gap-2 order-3">
            {RIGHT_TECH_STACK.map((tech, idx) => {
              const globalIdx = 12 + idx;
              const isActive = activeIndex === globalIdx;
              return (
                <button
                  key={tech.id}
                  type="button"
                  ref={(el) => {
                    rowRefs.current[tech.id] = el;
                  }}
                  onMouseEnter={() => setActiveIndex(globalIdx)}
                  onClick={() => setActiveIndex(globalIdx)}
                  className={`tech-row-right w-full text-left flex items-center justify-between gap-3 px-3.5 py-2 rounded-2xl border backdrop-blur-md transition-all duration-300 ${
                    isActive
                      ? 'bg-purple-500/15 border-purple-300/70 shadow-[0_0_24px_rgba(168,85,247,0.24)]'
                      : 'bg-[#0d0521]/75 border-white/10 hover:border-purple-300/40'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                        isActive
                          ? 'bg-purple-500/30 border-purple-300/60'
                          : 'bg-white/[0.04] border-white/10'
                      }`}
                    >
                      <img
                        src={tech.icon}
                        alt={tech.name}
                        loading="lazy"
                        className="w-4 h-4 object-contain"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-semibold text-white truncate">
                        {tech.name}
                      </h4>
                      <p className="text-[10px] font-mono text-purple-200/60 truncate">
                        {tech.role}
                      </p>
                    </div>
                  </div>

                  <span className="relative flex items-center justify-center w-3.5 h-3.5 shrink-0">
                    {isActive && (
                      <span className="absolute w-3 h-3 rounded-full bg-purple-400/40 animate-ping" />
                    )}
                    <span
                      className={`w-2 h-2 rounded-full transition-colors ${
                        isActive ? 'bg-purple-300' : 'bg-white/20'
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
