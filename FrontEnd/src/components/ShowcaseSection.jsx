import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TECH_STACK = [
  { id: 'typescript', name: 'TypeScript', color: '#3178C6', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
  { id: 'javascript', name: 'JavaScript', color: '#F7DF1E', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { id: 'react', name: 'React.js', color: '#61DAFB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { id: 'nextjs', name: 'Next.js', color: '#E2E8F0', icon: 'https://cdn.simpleicons.org/nextdotjs/FFFFFF' },
  { id: 'tailwind', name: 'Tailwind CSS', color: '#06B6D4', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { id: 'threejs', name: 'Three.js', color: '#C084FC', icon: 'https://cdn.simpleicons.org/threedotjs/FFFFFF' },
  { id: 'gsap', name: 'GSAP Motion', color: '#88CE02', icon: 'https://cdn.simpleicons.org/greensock/88CE02' },
  { id: 'framer', name: 'Framer Motion', color: '#E879F9', icon: 'https://cdn.simpleicons.org/framer/FFFFFF' },
  { id: 'redux', name: 'Redux Toolkit', color: '#764ABC', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg' },
  { id: 'vite', name: 'Vite', color: '#646CFF', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg' },
  { id: 'html5', name: 'HTML5 & CSS3', color: '#E34F26', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
  { id: 'webgl', name: 'GLSL Shaders', color: '#F43F5E', icon: 'https://cdn.simpleicons.org/webgl/FFFFFF' },
  { id: 'nodejs', name: 'Node.js', color: '#5FA04E', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { id: 'express', name: 'Express.js', color: '#CBD5E1', icon: 'https://cdn.simpleicons.org/express/FFFFFF' },
  { id: 'nestjs', name: 'NestJS', color: '#E0234E', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg' },
  { id: 'graphql', name: 'GraphQL', color: '#E10098', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg' },
  { id: 'socketio', name: 'Socket.io', color: '#38BDF8', icon: 'https://cdn.simpleicons.org/socketdotio/FFFFFF' },
  { id: 'mongodb', name: 'MongoDB', color: '#47A248', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
  { id: 'postgresql', name: 'PostgreSQL', color: '#4169E1', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  { id: 'prisma', name: 'Prisma ORM', color: '#38BDF8', icon: 'https://cdn.simpleicons.org/prisma/FFFFFF' },
  { id: 'redis', name: 'Redis', color: '#FF4438', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg' },
  { id: 'docker', name: 'Docker', color: '#2496ED', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { id: 'aws', name: 'AWS & Cloud', color: '#FF9900', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg' },
  { id: 'stripe', name: 'Stripe & CI/CD', color: '#635BFF', icon: 'https://cdn.simpleicons.org/stripe/635BFF' },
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
  const stageRef = useRef(null);
  const nodeRefs = useRef([]);
  const glowRefs = useRef([]);
  const revealedRef = useRef(new Array(TECH_STACK.length).fill(false));
  const pipePathRef = useRef(null);
  const pipeGlowRef = useRef(null);
  const pipeOrbRef = useRef(null);
  const pipeOrbHaloRef = useRef(null);

  const [layout, setLayout] = useState({
    width: 1200,
    height: 2600,
    d: '',
    nodeCoords: [],
  });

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
    const wavePositions = new Float32Array(cols * rows * 3);
    const waveColors = new Float32Array(cols * rows * 3);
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
      opacity: 0.48,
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

  // 2. Compute Wide-Container Serpentine Wave Coordinates & Smooth SVG Path
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const computeWave = () => {
      const w = stage.clientWidth || 1200;
      const isMobile = w < 640;
      const stepY = isMobile ? 105 : 118;
      const topPad = 60;
      const bottomPad = 80;
      const totalH = topPad + (TECH_STACK.length - 1) * stepY + bottomPad;

      // Wide sinusoidal wave: starts centered at top (1 node), then winds back and forth
      const ampX = isMobile ? w * 0.27 : w * 0.34;
      const centerX = w * 0.5;

      const coords = TECH_STACK.map((_, i) => ({
        x: centerX + ampX * Math.sin(i * 0.82),
        y: topPad + i * stepY,
      }));

      let d = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
      for (let i = 0; i < coords.length - 1; i++) {
        const p0 = coords[i];
        const p1 = coords[i + 1];
        const midY = (p0.y + p1.y) / 2;
        d += ` C ${p0.x.toFixed(1)} ${midY.toFixed(1)}, ${p1.x.toFixed(1)} ${midY.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
      }

      setLayout({ width: w, height: totalH, d, nodeCoords: coords });
    };

    computeWave();
    const ro = new ResizeObserver(computeWave);
    ro.observe(stage);
    window.addEventListener('resize', computeWave);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', computeWave);
    };
  }, []);

  // 3. Scroll-Driven Winding Pipeline + One-by-One Glowing Circular Node Reveal
  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const pipePath = pipePathRef.current;
    const pipeGlow = pipeGlowRef.current;
    const orb = pipeOrbRef.current;
    const orbHalo = pipeOrbHaloRef.current;

    if (!section || !stage || !pipePath || !layout.d) return;

    const ctx = gsap.context(() => {
      // Header entrance
      if (headerRef.current) {
        const hTl = gsap.timeline({ paused: true });
        hTl.fromTo(
          headerRef.current.children,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.1, ease: 'power3.out' }
        );
        ScrollTrigger.create({
          trigger: headerRef.current,
          start: 'top 84%',
          end: 'bottom 15%',
          onEnter: () => hTl.restart(true),
          onEnterBack: () => hTl.restart(true),
        });
      }

      const totalLen = pipePath.getTotalLength();
      if (totalLen <= 0) return;

      gsap.set([pipePath, pipeGlow], {
        strokeDasharray: totalLen,
        strokeDashoffset: totalLen,
      });

      const startPt = pipePath.getPointAtLength(0);
      if (orb && orbHalo) {
        gsap.set([orb, orbHalo], { attr: { cx: startPt.x, cy: startPt.y }, opacity: 1 });
      }

      // Initialize all circular nodes hidden until the scroll pipeline reaches them
      nodeRefs.current.forEach((el, idx) => {
        if (!el) return;
        revealedRef.current[idx] = false;
        gsap.set(el, { opacity: 0, scale: 0.45, y: 18 });
        const glowEl = glowRefs.current[idx];
        if (glowEl) gsap.set(glowEl, { opacity: 0, scale: 0.5 });
      });

      const triggerNodeReveal = (idx, reveal) => {
        const el = nodeRefs.current[idx];
        const glowEl = glowRefs.current[idx];
        if (!el) return;

        if (reveal) {
          gsap.to(el, {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.55,
            ease: 'back.out(1.75)',
            overwrite: 'auto',
          });
          if (glowEl) {
            gsap.fromTo(
              glowEl,
              { opacity: 0.95, scale: 1.55 },
              {
                opacity: 0.38,
                scale: 1.05,
                duration: 0.85,
                ease: 'power2.out',
                overwrite: 'auto',
              }
            );
          }
        } else {
          gsap.to(el, {
            opacity: 0,
            scale: 0.45,
            y: 18,
            duration: 0.32,
            ease: 'power2.in',
            overwrite: 'auto',
          });
          if (glowEl) {
            gsap.to(glowEl, {
              opacity: 0,
              scale: 0.5,
              duration: 0.25,
              overwrite: 'auto',
            });
          }
        }
      };

      gsap.to([pipePath, pipeGlow], {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: stage,
          start: 'top 72%',
          end: 'bottom 68%',
          scrub: 0.55,
          onUpdate: (self) => {
            const p = self.progress;
            if (orb && orbHalo) {
              const pt = pipePath.getPointAtLength(p * totalLen);
              orb.setAttribute('cx', pt.x.toFixed(1));
              orb.setAttribute('cy', pt.y.toFixed(1));
              orbHalo.setAttribute('cx', pt.x.toFixed(1));
              orbHalo.setAttribute('cy', pt.y.toFixed(1));
            }

            // Reveal each circular node one-by-one as the pipeline reaches it
            const count = TECH_STACK.length;
            for (let i = 0; i < count; i++) {
              const threshold = i === 0 ? 0.005 : i / (count - 1) - 0.015;
              const shouldReveal = p >= threshold;
              if (revealedRef.current[i] !== shouldReveal) {
                revealedRef.current[i] = shouldReveal;
                triggerNodeReveal(i, shouldReveal);
              }
            }
          },
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [layout.d]);

  return (
    <section
      id="showcase"
      ref={sectionRef}
      aria-label="Technology Stack Serpentine Pipeline"
      className="relative w-full py-24 sm:py-32 bg-[#06050c] overflow-hidden"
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

      {/* Three.js 3D Cosmic Particle Wave Background (Fixed within section viewport) */}
      <div
        ref={bgWrapRef}
        aria-hidden="true"
        className="sticky top-0 h-screen -mb-[100vh] inset-x-0 z-0 pointer-events-none"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
        }}
      />

      {/* Wide Container Matching CreativeProcess (max-w-[1600px]) */}
      <div className="relative z-10 max-w-[1600px] w-full mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
          <p className="text-[11px] font-mono tracking-[0.34em] uppercase text-purple-300/80 mb-3 opacity-0">
            04. TECHNOLOGY ECOSYSTEM
          </p>
          <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-semibold tracking-tight text-white leading-tight mb-4 opacity-0">
            Engineering With{' '}
            <span className="text-lavender-glow font-bold">Modern Precision</span>
          </h2>
          <p className="text-xs sm:text-base text-slate-300/75 opacity-0">
            Scroll down to trace our full-stack pipeline as each technology illuminates in sequence.
          </p>
        </div>

        {/* Winding Serpentine Circular Node Stage */}
        <div
          ref={stageRef}
          className="relative w-full"
          style={{ height: `${layout.height}px` }}
        >
          {/* SVG Winding S-Wave Pipeline */}
          {layout.d && (
            <svg
              aria-hidden="true"
              width={layout.width}
              height={layout.height}
              viewBox={`0 0 ${layout.width} ${layout.height}`}
              className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
            >
              <defs>
                <linearGradient id="serpentine-tech-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#c084fc" />
                  <stop offset="50%" stopColor="#e879f9" />
                  <stop offset="100%" stopColor="#67e8f9" />
                </linearGradient>
              </defs>

              {/* Dim Base Path */}
              <path
                d={layout.d}
                fill="none"
                stroke="rgba(192, 132, 252, 0.14)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Soft Ambient Pipeline Glow */}
              <path
                ref={pipeGlowRef}
                d={layout.d}
                fill="none"
                stroke="url(#serpentine-tech-grad)"
                strokeWidth="12"
                strokeLinecap="round"
                opacity="0.26"
                style={{ filter: 'blur(7px)' }}
              />
              {/* Crisp Scrubbed Pipeline Beam */}
              <path
                ref={pipePathRef}
                d={layout.d}
                fill="none"
                stroke="url(#serpentine-tech-grad)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Traveling Glowing Leading Orb */}
              <circle ref={pipeOrbHaloRef} r="16" fill="rgba(216, 180, 254, 0.32)" opacity="0" />
              <circle ref={pipeOrbRef} r="5.5" fill="#ffffff" opacity="0" />
            </svg>
          )}

          {/* 24 Circular Glowing Tech Medallions Positioned Along the Wave */}
          {layout.nodeCoords.map((pt, idx) => {
            const tech = TECH_STACK[idx];
            return (
              <div
                key={tech.id}
                ref={(el) => {
                  nodeRefs.current[idx] = el;
                }}
                style={{
                  left: `${pt.x}px`,
                  top: `${pt.y}px`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center group"
              >
                {/* Luminous Burst Halo Behind Circle */}
                <div
                  ref={(el) => {
                    glowRefs.current[idx] = el;
                  }}
                  aria-hidden="true"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[58%] w-24 h-24 sm:w-28 sm:h-28 rounded-full pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, ${tech.color}66 0%, transparent 70%)`,
                    filter: 'blur(10px)',
                  }}
                />

                {/* Circular Glass Orb */}
                <div
                  className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#100626]/95 backdrop-blur-xl border-2 flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{
                    borderColor: `${tech.color}99`,
                    boxShadow: `0 0 28px ${tech.color}40, inset 0 0 18px ${tech.color}22`,
                  }}
                >
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    loading="lazy"
                    className="w-7 h-7 sm:w-9 sm:h-9 object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>

                {/* Crisp Name Badge Below Circle */}
                <span className="mt-2.5 px-2.5 py-0.5 rounded-full bg-[#0b041c]/90 border border-purple-300/20 text-[11px] sm:text-xs font-medium tracking-wide text-purple-50 whitespace-nowrap shadow-md">
                  {tech.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
