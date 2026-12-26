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

const WEBSITE_CATEGORIES = [
  {
    id: 'ecommerce',
    title: 'E-Commerce Platforms',
    desc: 'High-speed storefronts with cart, checkout & Stripe/SSLCommerz.',
    stack: ['Next.js', 'Node.js', 'Stripe', 'Redis'],
    Icon: ShoppingBag,
    accent: '#f472b6',
  },
  {
    id: 'saas',
    title: 'SaaS Dashboards',
    desc: 'Multi-tenant analytics, billing & role-based workspaces.',
    stack: ['React.js', 'TypeScript', 'PostgreSQL', 'AWS'],
    Icon: Layers,
    accent: '#a78bfa',
  },
  {
    id: '3d-webgl',
    title: '3D & WebGL Worlds',
    desc: 'Interactive Three.js scenes, shaders & 60 FPS GSAP motion.',
    stack: ['Three.js', 'GSAP', 'Tailwind', 'React.js'],
    Icon: Box,
    accent: '#c084fc',
  },
  {
    id: 'marketplace',
    title: 'Multi-Vendor Marketplaces',
    desc: 'Vendor portals, split payouts & scalable catalog search.',
    stack: ['Next.js', 'MongoDB', 'Node.js', 'Docker'],
    Icon: Globe,
    accent: '#38bdf8',
  },
  {
    id: 'dropshipping',
    title: 'Dropshipping Portals',
    desc: 'Automated supplier sync, order tracking & webhook pipelines.',
    stack: ['React.js', 'Node.js', 'Stripe', 'MongoDB'],
    Icon: Rocket,
    accent: '#fb923c',
  },
  {
    id: 'lms',
    title: 'LMS & Course Selling',
    desc: 'Video streaming, quizzes, certificates & student progress.',
    stack: ['Next.js', 'PostgreSQL', 'AWS', 'Stripe'],
    Icon: GraduationCap,
    accent: '#34d399',
  },
  {
    id: 'inventory',
    title: 'Inventory & POS Systems',
    desc: 'Real-time stock sync, barcode billing & warehouse logs.',
    stack: ['React.js', 'Node.js', 'MongoDB', 'Redis'],
    Icon: Database,
    accent: '#60a5fa',
  },
  {
    id: 'gaming',
    title: 'Gaming & Esports Hubs',
    desc: 'Live tournaments, leaderboards & real-time match rooms.',
    stack: ['Three.js', 'GSAP', 'Node.js', 'Redis'],
    Icon: Gamepad2,
    accent: '#f87171',
  },
  {
    id: 'cms',
    title: 'Custom Admin CMS',
    desc: 'Tailored content management with instant live publishing.',
    stack: ['React.js', 'TypeScript', 'MongoDB', 'Tailwind'],
    Icon: LayoutDashboard,
    accent: '#fbbf24',
  },
  {
    id: 'ai-tools',
    title: 'AI & Automation Tools',
    desc: 'LLM-powered workflows, smart assistants & background jobs.',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Docker'],
    Icon: Cpu,
    accent: '#2dd4bf',
  },
  {
    id: 'landing',
    title: 'High-Converting Landing',
    desc: '99+ Lighthouse speed with bespoke scroll storytelling.',
    stack: ['React.js', 'GSAP', 'Tailwind', 'Three.js'],
    Icon: Zap,
    accent: '#facc15',
  },
  {
    id: 'enterprise',
    title: 'Enterprise Web Portals',
    desc: 'Hardened cloud architecture with CI/CD & zero-downtime scale.',
    stack: ['TypeScript', 'PostgreSQL', 'Docker', 'AWS'],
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
  { name: 'Stripe', icon: 'https://cdn.simpleicons.org/stripe/635BFF' },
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
  const dockRef = useRef(null);
  const gridRef = useRef(null);

  const [selectedTech, setSelectedTech] = useState(null);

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

    const cols = 56;
    const rows = 32;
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
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const wavePoints = new THREE.Points(waveGeo, waveMat);
    wavePoints.position.y = -2.2;
    scene.add(wavePoints);

    const starCount = 300;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 42;
      starPositions[i * 3 + 1] = Math.random() * 18 - 4;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 28;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.14,
      map: particleTex,
      color: 0xe9d5ff,
      transparent: true,
      opacity: 0.45,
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
        if (isVisible && !rafId) rafId = requestAnimationFrame(animate);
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

  // 2. Continuous GSAP Scroll-In-View Choreography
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

      if (dockRef.current) {
        tl.fromTo(
          dockRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          0.2
        );
      }

      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('.clean-cat-card');
        tl.fromTo(
          cards,
          { opacity: 0, y: 24, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.55,
            stagger: 0.045,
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

  const handleCardTilt = (e, el) => {
    if (window.innerWidth < 1024) return;
    const rect = el.getBoundingClientRect();
    const rx = ((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * -5;
    const ry = ((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 5;
    el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
  };

  const handleCardReset = (el) => {
    el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <section
      id="showcase"
      ref={sectionRef}
      aria-label="Tech Stack & Website Categories"
      className="relative w-full min-h-screen py-20 sm:py-28 bg-[#06050c] overflow-hidden"
    >
      {/* Atmospheric Lavender / Indigo Glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 55% at 50% 50%, rgba(126, 34, 206, 0.18) 0%, rgba(76, 29, 149, 0.08) 45%, rgba(6, 5, 12, 0) 78%)',
          }}
        />
        <div className="absolute top-[12%] left-[10%] w-[420px] h-[420px] rounded-full bg-purple-700/12 blur-[140px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[440px] h-[360px] rounded-full bg-indigo-700/12 blur-[140px]" />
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

      {/* Clean Structured Content */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-2xl mx-auto text-center mb-8 sm:mb-10">
          <p className="text-[11px] font-mono tracking-[0.32em] uppercase text-purple-300/80 mb-3 opacity-0">
            04. TECH STACK &amp; SOLUTIONS
          </p>
          <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-white leading-tight mb-3 opacity-0">
            Connected Stack &amp;{' '}
            <span className="text-lavender-glow font-bold">12 Web Categories</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300/75 opacity-0">
            Select any technology below to highlight the platforms powered by it.
          </p>
        </div>

        {/* Clean Interactive Tech Stack Dock */}
        <div
          ref={dockRef}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-8 sm:mb-12 opacity-0"
        >
          <button
            type="button"
            onClick={() => setSelectedTech(null)}
            className={`px-3.5 py-2 rounded-xl text-xs font-mono tracking-wider uppercase border transition-all duration-200 ${
              selectedTech === null
                ? 'bg-purple-500/25 border-purple-300/60 text-white shadow-[0_0_20px_rgba(168,85,247,0.3)]'
                : 'bg-[#0e0622]/75 border-white/10 text-purple-200/70 hover:text-white hover:border-purple-300/35'
            }`}
          >
            All (12)
          </button>

          {CORE_TECH_STACK.map((tech) => {
            const isSelected = selectedTech === tech.name;
            return (
              <button
                key={tech.name}
                type="button"
                onClick={() => setSelectedTech(isSelected ? null : tech.name)}
                className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border transition-all duration-200 ${
                  isSelected
                    ? 'bg-purple-500/25 border-purple-300/65 text-white shadow-[0_0_20px_rgba(168,85,247,0.35)] scale-[1.03]'
                    : 'bg-[#0e0622]/75 border-white/10 text-purple-100/80 hover:text-white hover:border-purple-300/40'
                }`}
              >
                <img
                  src={tech.icon}
                  alt={tech.name}
                  loading="lazy"
                  className="w-4 h-4 object-contain shrink-0"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <span className="text-[11px] sm:text-xs font-medium whitespace-nowrap">
                  {tech.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Clean 12-Category Responsive Bento Grid (1-col Mobile -> 2-col Tablet -> 3/4-col Desktop) */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-4"
        >
          {WEBSITE_CATEGORIES.map((cat) => {
            const Icon = cat.Icon;
            const isDimmed = selectedTech && !cat.stack.includes(selectedTech);
            const isHighlighted = selectedTech && cat.stack.includes(selectedTech);

            return (
              <div
                key={cat.id}
                onMouseMove={(e) => handleCardTilt(e, e.currentTarget)}
                onMouseLeave={(e) => handleCardReset(e.currentTarget)}
                className={`clean-cat-card rounded-2xl p-4 sm:p-5 bg-[#0f0624]/80 backdrop-blur-md border transition-all duration-300 ${
                  isHighlighted
                    ? 'border-purple-300/65 shadow-[0_0_28px_rgba(168,85,247,0.28)]'
                    : isDimmed
                    ? 'border-white/5 opacity-35 scale-[0.98]'
                    : 'border-purple-300/15 hover:border-purple-300/45'
                }`}
              >
                <div className="flex items-center gap-3 mb-2.5">
                  <span
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border border-white/10"
                    style={{ backgroundColor: `${cat.accent}18` }}
                  >
                    <Icon className="w-4 h-4" style={{ color: cat.accent }} />
                  </span>
                  <h3 className="text-sm sm:text-[15px] font-semibold text-white leading-snug">
                    {cat.title}
                  </h3>
                </div>

                <p className="text-xs text-slate-300/75 leading-relaxed mb-3.5">
                  {cat.desc}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {cat.stack.map((techName) => {
                    const match = selectedTech === techName;
                    return (
                      <span
                        key={techName}
                        className={`px-2 py-0.5 rounded-md text-[10px] font-mono border transition-colors ${
                          match
                            ? 'bg-purple-500/30 border-purple-300/60 text-white'
                            : 'bg-white/[0.03] border-white/10 text-purple-200/70'
                        }`}
                      >
                        {techName}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
