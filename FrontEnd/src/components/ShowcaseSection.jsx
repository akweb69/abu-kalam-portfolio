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

const CATEGORIES = [
  {
    id: 'ecommerce',
    title: 'E-Commerce Platforms',
    stack: 'Next.js, Node.js, Stripe, Redis',
    Icon: ShoppingBag,
    accent: '#c084fc',
  },
  {
    id: 'saas',
    title: 'SaaS Dashboards & Billing',
    stack: 'React.js, TypeScript, PostgreSQL, AWS',
    Icon: Layers,
    accent: '#a855f7',
  },
  {
    id: '3d-webgl',
    title: '3D & WebGL Experiences',
    stack: 'Three.js, GSAP, Tailwind CSS, WebGL',
    Icon: Box,
    accent: '#e879f9',
  },
  {
    id: 'marketplace',
    title: 'Multi-Vendor Marketplaces',
    stack: 'Next.js, MongoDB, Microservices, Docker',
    Icon: Globe,
    accent: '#38bdf8',
  },
  {
    id: 'dropshipping',
    title: 'Dropshipping & Fulfillment',
    stack: 'React.js, Node.js, Webhooks, Stripe',
    Icon: Rocket,
    accent: '#fb923c',
  },
  {
    id: 'lms',
    title: 'LMS & Course Selling',
    stack: 'Next.js, PostgreSQL, Video CDN, Auth',
    Icon: GraduationCap,
    accent: '#34d399',
  },
  {
    id: 'inventory',
    title: 'Inventory & POS Systems',
    stack: 'React.js, Node.js, Socket.io, MongoDB',
    Icon: Database,
    accent: '#60a5fa',
  },
  {
    id: 'gaming',
    title: 'Gaming & Esports Portals',
    stack: 'Three.js, GSAP, Node.js, Redis',
    Icon: Gamepad2,
    accent: '#f472b6',
  },
  {
    id: 'cms',
    title: 'Custom Admin CMS & AI',
    stack: 'TypeScript, Next.js, LLM APIs, MongoDB',
    Icon: Cpu,
    accent: '#2dd4bf',
  },
  {
    id: 'landing',
    title: 'High-Converting Landing',
    stack: 'React.js, GSAP ScrollTrigger, 99+ Speed',
    Icon: Zap,
    accent: '#facc15',
  },
  {
    id: 'enterprise',
    title: 'Enterprise Cloud Portals',
    stack: 'Docker, Kubernetes, Nginx, AWS, CI/CD',
    Icon: Briefcase,
    accent: '#818cf8',
  },
];

const CORE_TECH_STACK = [
  { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
  { name: 'React.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'Next.js', icon: 'https://cdn.simpleicons.org/nextdotjs/FFFFFF' },
  { name: 'Tailwind', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'Three.js', icon: 'https://cdn.simpleicons.org/threedotjs/FFFFFF' },
  { name: 'GSAP', icon: 'https://cdn.simpleicons.org/greensock/88CE02' },
  { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  { name: 'Redis', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg' },
  { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { name: 'AWS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg' },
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
  const rowRefs = useRef([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [treeGeo, setTreeGeo] = useState({ width: 1000, height: 600, paths: [] });

  // Continuous auto-cycling animation down the network tree
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CATEGORIES.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [isPaused]);

  // 1. Three.js 3D Animated Cosmic Particle Wave Background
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

  // 2. Compute Clean Bezier Tree Branches from Left Core Card to Every Right Category Row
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
      const sx = coreRect.right - wrapRect.left;
      const sy = coreRect.top - wrapRect.top + coreRect.height / 2;

      const paths = CATEGORIES.map((cat, idx) => {
        const rowEl = rowRefs.current[idx];
        if (!rowEl) return null;
        const r = rowEl.getBoundingClientRect();
        const ex = r.left - wrapRect.left;
        const ey = r.top - wrapRect.top + r.height / 2;
        const cx1 = sx + (ex - sx) * 0.45;
        const cx2 = sx + (ex - sx) * 0.55;

        return {
          id: cat.id,
          d: `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${cx1.toFixed(1)} ${sy.toFixed(1)}, ${cx2.toFixed(1)} ${ey.toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`,
        };
      }).filter(Boolean);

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
          { opacity: 0, x: -26, scale: 0.96 },
          { opacity: 1, x: 0, scale: 1, duration: 0.7, ease: 'power3.out' },
          0.18
        );
      }

      const validRows = rowRefs.current.filter(Boolean);
      if (validRows.length > 0) {
        tl.fromTo(
          validRows,
          { opacity: 0, x: 24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            stagger: 0.045,
            ease: 'power3.out',
          },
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
      aria-label="Tech Stack & Solutions Tree Network"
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
        <div ref={headerRef} className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
          <p className="text-[11px] font-mono tracking-[0.32em] uppercase text-purple-300/80 mb-2.5 opacity-0">
            04. TECH STACK &amp; SOLUTIONS
          </p>
          <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-white leading-tight mb-2.5 opacity-0">
            Core Stack &amp;{' '}
            <span className="text-lavender-glow font-bold">11 Web Architectures</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300/75 opacity-0">
            Continuous live routing from our full-stack core to every specialized web category.
          </p>
        </div>

        {/* Reference-Matched Tree Network: Left Core Hub -> Curved Bezier Branches -> Right Row Stack */}
        <div
          ref={treeWrapRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-center"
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
              {treeGeo.paths.map((p, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <g key={p.id}>
                    <path
                      d={p.d}
                      fill="none"
                      stroke={isActive ? '#c084fc' : 'rgba(192, 132, 252, 0.16)'}
                      strokeWidth={isActive ? 2.4 : 1.25}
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
                        <circle r="3.5" fill="#ffffff">
                          <animateMotion dur="1.3s" repeatCount="indefinite" path={p.d} />
                        </circle>
                      </>
                    )}
                  </g>
                );
              })}
            </svg>
          )}

          {/* Left Column: Dark Glass "CORE STACK" Headquarters Card */}
          <div className="lg:col-span-4 relative z-10 flex justify-center lg:justify-start">
            <div
              ref={coreCardRef}
              className="w-full max-w-sm rounded-3xl p-6 bg-[#11062b]/90 backdrop-blur-xl border border-purple-300/35 shadow-[0_20px_60px_rgba(107,33,168,0.28)]"
            >
              <div className="w-11 h-11 rounded-2xl bg-purple-500/20 border border-purple-300/35 flex items-center justify-center mb-4">
                <LayoutDashboard className="w-5 h-5 text-purple-200" />
              </div>

              <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-purple-300/80 mb-1">
                ENGINEERING CORE
              </p>
              <h3 className="text-xl font-bold text-white tracking-tight mb-1.5">
                Abu Kalam Stack
              </h3>
              <p className="text-xs text-slate-300/75 mb-5">
                12 production technologies powering scalable digital platforms.
              </p>

              {/* Clean 4x3 Brand Logo Pills inside Headquarters Card */}
              <div className="grid grid-cols-3 gap-2">
                {CORE_TECH_STACK.map((tech) => (
                  <div
                    key={tech.name}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/[0.05] border border-white/10"
                  >
                    <img
                      src={tech.icon}
                      alt={tech.name}
                      loading="lazy"
                      className="w-3.5 h-3.5 object-contain shrink-0"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <span className="text-[10px] font-medium text-purple-100 truncate">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Clean Vertical Stack of Horizontal Category Rows */}
          <div className="lg:col-span-8 relative z-10 flex flex-col gap-2.5">
            {CATEGORIES.map((cat, idx) => {
              const Icon = cat.Icon;
              const isActive = idx === activeIndex;

              return (
                <button
                  key={cat.id}
                  type="button"
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border backdrop-blur-md transition-all duration-300 ${
                    isActive
                      ? 'bg-purple-500/15 border-purple-300/65 shadow-[0_0_28px_rgba(168,85,247,0.22)]'
                      : 'bg-[#0d0521]/75 border-white/10 hover:border-purple-300/35'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border transition-colors duration-300 ${
                        isActive
                          ? 'bg-purple-500/30 border-purple-300/60 text-white'
                          : 'bg-white/[0.04] border-white/10 text-purple-200/70'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>

                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-white truncate">
                        {cat.title}
                      </h4>
                      <p className="text-[11px] font-mono text-purple-200/65 truncate">
                        {cat.stack}
                      </p>
                    </div>
                  </div>

                  {/* Right Status Dot */}
                  <span className="relative flex items-center justify-center w-4 h-4 shrink-0">
                    {isActive && (
                      <span className="absolute w-3.5 h-3.5 rounded-full bg-purple-400/40 animate-ping" />
                    )}
                    <span
                      className={`w-2 h-2 rounded-full transition-colors duration-300 ${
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
