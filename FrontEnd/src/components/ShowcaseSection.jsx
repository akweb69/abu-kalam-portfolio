import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ============================================================================
   6 Pipeline Rows x 4 Tech Stack Cards = 24 Technologies
   Serpentine flow: Even rows (L -> R), Odd rows (R -> L)
   ============================================================================ */
const PIPELINE_ROWS = [
  {
    stage: '01 • Frontend Core',
    items: [
      { id: 'typescript', name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
      { id: 'javascript', name: 'JavaScript ES2025', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
      { id: 'react', name: 'React.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
      { id: 'nextjs', name: 'Next.js', icon: 'https://cdn.simpleicons.org/nextdotjs/FFFFFF' },
    ],
  },
  {
    stage: '02 • Motion & 3D',
    items: [
      { id: 'tailwind', name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
      { id: 'threejs', name: 'Three.js', icon: 'https://cdn.simpleicons.org/threedotjs/FFFFFF' },
      { id: 'gsap', name: 'GSAP Motion', icon: 'https://cdn.simpleicons.org/greensock/88CE02' },
      { id: 'framer', name: 'Framer Motion', icon: 'https://cdn.simpleicons.org/framer/FFFFFF' },
    ],
  },
  {
    stage: '03 • UI & Shaders',
    items: [
      { id: 'redux', name: 'Redux Toolkit', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg' },
      { id: 'vite', name: 'Vite', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg' },
      { id: 'html5', name: 'HTML5 & CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
      { id: 'webgl', name: 'GLSL Shaders', icon: 'https://cdn.simpleicons.org/webgl/990000' },
    ],
  },
  {
    stage: '04 • Backend & Real-Time',
    items: [
      { id: 'nodejs', name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
      { id: 'express', name: 'Express.js', icon: 'https://cdn.simpleicons.org/express/FFFFFF' },
      { id: 'nestjs', name: 'NestJS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg' },
      { id: 'socketio', name: 'Socket.io', icon: 'https://cdn.simpleicons.org/socketdotio/FFFFFF' },
    ],
  },
  {
    stage: '05 • APIs & Databases',
    items: [
      { id: 'graphql', name: 'GraphQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg' },
      { id: 'mongodb', name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
      { id: 'postgresql', name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
      { id: 'prisma', name: 'Prisma ORM', icon: 'https://cdn.simpleicons.org/prisma/FFFFFF' },
    ],
  },
  {
    stage: '06 • Cloud & DevOps',
    items: [
      { id: 'redis', name: 'Redis', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg' },
      { id: 'docker', name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
      { id: 'aws', name: 'AWS & Cloudflare', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg' },
      { id: 'stripe', name: 'Stripe & CI/CD', icon: 'https://cdn.simpleicons.org/stripe/635BFF' },
    ],
  },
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
  const pipelineWrapRef = useRef(null);
  const rowRefs = useRef([]);
  const cardRefs = useRef({});
  const pipePathRef = useRef(null);
  const pipeGlowRef = useRef(null);
  const pipeOrbRef = useRef(null);
  const pipeOrbHaloRef = useRef(null);

  const [pipeGeo, setPipeGeo] = useState({ width: 1000, height: 900, d: '' });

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

  // 2. Compute Serpentine Pipeline SVG Path passing through every card (snake order)
  useEffect(() => {
    const wrap = pipelineWrapRef.current;
    if (!wrap) return;

    const computePipeline = () => {
      const wrapRect = wrap.getBoundingClientRect();
      const orderedPts = [];

      PIPELINE_ROWS.forEach((row, rowIdx) => {
        const isOddRow = rowIdx % 2 === 1;
        const rowPts = row.items
          .map((item) => {
            const el = cardRefs.current[item.id];
            if (!el) return null;
            const r = el.getBoundingClientRect();
            return {
              x: r.left - wrapRect.left + r.width / 2,
              y: r.top - wrapRect.top + r.height / 2,
            };
          })
          .filter(Boolean);

        // On desktop (4-col), reverse odd rows for serpentine S-turn flow
        if (wrapRect.width >= 768 && isOddRow) {
          rowPts.reverse();
        }
        orderedPts.push(...rowPts);
      });

      if (orderedPts.length < 2) return;

      let d = `M ${orderedPts[0].x.toFixed(1)} ${orderedPts[0].y.toFixed(1)}`;
      for (let i = 0; i < orderedPts.length - 1; i++) {
        const p0 = orderedPts[i];
        const p1 = orderedPts[i + 1];
        const dx = Math.abs(p1.x - p0.x);
        const dy = Math.abs(p1.y - p0.y);

        if (dy < 20) {
          // Horizontal segment across row with subtle wave
          const midX = (p0.x + p1.x) / 2;
          d += ` C ${midX.toFixed(1)} ${p0.y.toFixed(1)}, ${midX.toFixed(1)} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
        } else if (dx < 25) {
          // Vertical U-turn bend at the edge of a row
          const dir = p0.x > wrapRect.width / 2 ? 1 : -1;
          const bulge = (wrapRect.width >= 768 ? 44 : 26) * dir;
          const midY = (p0.y + p1.y) / 2;
          d += ` C ${(p0.x + bulge).toFixed(1)} ${p0.y.toFixed(1)}, ${(p1.x + bulge).toFixed(1)} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
        } else {
          // Diagonal transition (mobile 2-col row wrap)
          const midY = (p0.y + p1.y) / 2;
          d += ` C ${p0.x.toFixed(1)} ${midY.toFixed(1)}, ${p1.x.toFixed(1)} ${midY.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
        }
      }

      setPipeGeo({
        width: Math.max(1, Math.round(wrapRect.width)),
        height: Math.max(1, Math.round(wrapRect.height)),
        d,
      });
    };

    computePipeline();
    const ro = new ResizeObserver(computePipeline);
    ro.observe(wrap);
    window.addEventListener('resize', computePipeline);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', computePipeline);
    };
  }, []);

  // 3. GSAP Scroll-Scrubbed Pipeline Draw + Continuous In-View Row Choreography
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Header entrance (replays on every entry)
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

        ScrollTrigger.create({
          trigger: headerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          onLeave: () => hTl.pause(0),
          onLeaveBack: () => hTl.pause(0),
        });
      }

      // Scroll-scrubbed Serpentine Pipeline Draw + Traveling Glowing Orb
      const pipePath = pipePathRef.current;
      const pipeGlow = pipeGlowRef.current;
      const orb = pipeOrbRef.current;
      const orbHalo = pipeOrbHaloRef.current;

      if (pipePath && pipeGeo.d) {
        const totalLen = pipePath.getTotalLength();
        if (totalLen > 0) {
          gsap.set([pipePath, pipeGlow], {
            strokeDasharray: totalLen,
            strokeDashoffset: totalLen,
          });

          const startPt = pipePath.getPointAtLength(0);
          if (orb && orbHalo) {
            gsap.set([orb, orbHalo], { attr: { cx: startPt.x, cy: startPt.y }, opacity: 1 });
          }

          gsap.to([pipePath, pipeGlow], {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: pipelineWrapRef.current,
              start: 'top 72%',
              end: 'bottom 60%',
              scrub: 0.6,
              onUpdate: (self) => {
                if (!orb || !orbHalo) return;
                const pt = pipePath.getPointAtLength(self.progress * totalLen);
                orb.setAttribute('cx', pt.x.toFixed(1));
                orb.setAttribute('cy', pt.y.toFixed(1));
                orbHalo.setAttribute('cx', pt.x.toFixed(1));
                orbHalo.setAttribute('cy', pt.y.toFixed(1));
              },
            },
          });
        }
      }

      // Per-Row Continuous Scroll-In-View Animation (4 cards per row, staggered in flow direction)
      rowRefs.current.forEach((rowEl, rowIdx) => {
        if (!rowEl) return;
        const cards = Array.from(rowEl.querySelectorAll('.pipe-tech-card'));
        const isOddRow = rowIdx % 2 === 1;
        const orderedCards = isOddRow ? [...cards].reverse() : cards;
        const label = rowEl.querySelector('.pipe-stage-label');

        const rowTl = gsap.timeline({ paused: true });

        if (label) {
          rowTl.fromTo(
            label,
            { opacity: 0, x: isOddRow ? 16 : -16 },
            { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out' },
            0
          );
        }

        rowTl.fromTo(
          orderedCards,
          { opacity: 0, y: 24, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            stagger: 0.09,
            ease: 'back.out(1.5)',
          },
          0.08
        );

        ScrollTrigger.create({
          trigger: rowEl,
          start: 'top 86%',
          end: 'bottom 14%',
          onEnter: () => rowTl.restart(true),
          onEnterBack: () => rowTl.restart(true),
        });

        ScrollTrigger.create({
          trigger: rowEl,
          start: 'top bottom',
          end: 'bottom top',
          onLeave: () => rowTl.pause(0),
          onLeaveBack: () => rowTl.pause(0),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [pipeGeo.d]);

  return (
    <section
      id="showcase"
      ref={sectionRef}
      aria-label="Technology Stack Pipeline"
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

      <div className="relative z-10 max-w-5xl w-full mx-auto px-5 sm:px-10">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-2xl mx-auto text-center mb-14 sm:mb-20">
          <p className="text-[11px] font-mono tracking-[0.32em] uppercase text-purple-300/80 mb-3 opacity-0">
            04. TECHNOLOGY ECOSYSTEM
          </p>
          <h2 className="text-2xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight text-white leading-tight mb-3 opacity-0">
            Engineering With{' '}
            <span className="text-lavender-glow font-bold">Modern Precision</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300/75 opacity-0">
            A unified full-stack pipeline bridging interactive 3D frontends, resilient APIs, and scalable cloud infrastructure.
          </p>
        </div>

        {/* Serpentine 4-Card-Per-Row Tech Stack Pipeline */}
        <div ref={pipelineWrapRef} className="relative space-y-10 sm:space-y-14">
          {/* SVG Serpentine Pipeline Path Behind Cards */}
          {pipeGeo.d && (
            <svg
              aria-hidden="true"
              width={pipeGeo.width}
              height={pipeGeo.height}
              viewBox={`0 0 ${pipeGeo.width} ${pipeGeo.height}`}
              className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
            >
              <defs>
                <linearGradient id="tech-pipe-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#c084fc" />
                  <stop offset="50%" stopColor="#e879f9" />
                  <stop offset="100%" stopColor="#67e8f9" />
                </linearGradient>
              </defs>
              {/* Static Dim Track */}
              <path
                d={pipeGeo.d}
                fill="none"
                stroke="rgba(192, 132, 252, 0.14)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Soft Glow */}
              <path
                ref={pipeGlowRef}
                d={pipeGeo.d}
                fill="none"
                stroke="url(#tech-pipe-grad)"
                strokeWidth="8"
                strokeLinecap="round"
                opacity="0.22"
                style={{ filter: 'blur(5px)' }}
              />
              {/* Foreground Scrubbed Pipeline Beam */}
              <path
                ref={pipePathRef}
                d={pipeGeo.d}
                fill="none"
                stroke="url(#tech-pipe-grad)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Leading Orb */}
              <circle ref={pipeOrbHaloRef} r="12" fill="rgba(216, 180, 254, 0.28)" opacity="0" />
              <circle ref={pipeOrbRef} r="4.5" fill="#ffffff" opacity="0" />
            </svg>
          )}

          {PIPELINE_ROWS.map((row, rowIdx) => {
            const isOddRow = rowIdx % 2 === 1;
            return (
              <div
                key={row.stage}
                ref={(el) => {
                  rowRefs.current[rowIdx] = el;
                }}
                className="relative z-10"
              >
                <div
                  className={`pipe-stage-label mb-3 text-[10px] font-mono tracking-[0.26em] uppercase text-purple-300/70 ${
                    isOddRow ? 'md:text-right' : 'text-left'
                  }`}
                >
                  {row.stage}
                </div>

                {/* 4 Tech Stack Cards per Line (2x2 on small phones, 4-in-a-row on md+) */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
                  {row.items.map((tech) => (
                    <div
                      key={tech.id}
                      ref={(el) => {
                        cardRefs.current[tech.id] = el;
                      }}
                      className="pipe-tech-card group flex flex-col items-center justify-center gap-2.5 py-5 px-3 rounded-2xl bg-[#0e0622]/90 backdrop-blur-md border border-purple-300/20 hover:border-purple-300/65 hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(168,85,247,0.28)] transition-all duration-300 opacity-0"
                    >
                      <img
                        src={tech.icon}
                        alt={tech.name}
                        loading="lazy"
                        className="w-8 h-8 sm:w-9 sm:h-9 object-contain group-hover:scale-110 transition-transform duration-300"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                      <span className="text-xs sm:text-sm font-medium text-purple-50/90 text-center truncate w-full group-hover:text-white transition-colors">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
