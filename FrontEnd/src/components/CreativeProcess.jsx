import React, { useEffect, useRef, useState } from 'react';
import {
  Layers,
  Code2,
  Gauge,
  ShieldCheck,
  Rocket,
  ArrowUpRight,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HEADER_PREFIX_TEXT = 'From System Blueprint to';
const HEADER_ROTATING_WORDS = [
  'Production Scale',
  'Full-Stack Speed',
  'Cloud Resilience',
];

const PROCESS_STEPS = [
  {
    number: '01',
    phase: 'Architect',
    subtitle: 'System & Database Design',
    description:
      'Blueprint scalable microservices, domain-driven API contracts, and indexed MongoDB / PostgreSQL schemas engineered for high concurrency and zero bottlenecks.',
    deliverables: ['System Architecture', 'DB Schema & Indexing', 'API Contract Design'],
    actionLabel: 'Inspect Case Studies',
    targetSection: '#work',
    icon: Layers,
  },
  {
    number: '02',
    phase: 'Develop',
    subtitle: 'Full-Stack Engineering',
    description:
      'Crafting type-safe React, Next.js & Three.js frontends paired with resilient Node.js, Express, NestJS & GraphQL backends, WebSockets, and payment pipelines.',
    deliverables: ['React / Next.js + 3D', 'Node.js & GraphQL APIs', 'Real-Time & Payments'],
    actionLabel: 'Explore Live Builds',
    targetSection: '#work',
    icon: Code2,
  },
  {
    number: '03',
    phase: 'Optimize',
    subtitle: 'Speed & Core Web Vitals',
    description:
      'Eliminating latency with Redis caching, code-splitting, asset compression, query profiling, and GPU-accelerated GSAP motion locked at 60 FPS.',
    deliverables: ['Redis Caching', '99+ Lighthouse Score', 'Query & Bundle Tuning'],
    actionLabel: 'Test Performance Lab',
    targetSection: '#experiments',
    icon: Gauge,
  },
  {
    number: '04',
    phase: 'Secure',
    subtitle: 'Security Audit & Testing',
    description:
      'Hardening production systems with JWT/OAuth2 RBAC, rate limiting, input sanitization, automated integration tests, and OWASP vulnerability audits.',
    deliverables: ['Auth & RBAC Hardening', 'OWASP & Rate Limiting', 'Automated E2E Tests'],
    actionLabel: 'Review Architecture',
    targetSection: '#experiments',
    icon: ShieldCheck,
  },
  {
    number: '05',
    phase: 'Deploy',
    subtitle: 'CI/CD & Cloud Scale',
    description:
      'Shipping zero-downtime releases via Docker, Kubernetes, GitHub Actions, Nginx, and AWS / Cloudflare edge networks with live telemetry and auto-scaling.',
    deliverables: ['Docker & CI/CD', 'AWS / Cloudflare Edge', 'Zero-Downtime Scale'],
    actionLabel: 'Start Your Project',
    targetSection: '#contact',
    icon: Rocket,
  },
];

export default function CreativeProcess() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const typedPrefixRef = useRef(null);
  const rotatingWordRef = useRef(null);
  const timelineWrapRef = useRef(null);
  const nodeRefs = useRef([]);
  const snakePathRef = useRef(null);
  const snakeGlowPathRef = useRef(null);
  const snakeOrbRef = useRef(null);
  const snakeOrbHaloRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [snakeGeo, setSnakeGeo] = useState({ width: 1000, height: 1200, d: '' });

  // Build exact smooth cubic Bezier snake S-wave passing through every step node
  useEffect(() => {
    const wrap = timelineWrapRef.current;
    if (!wrap) return;

    const computePath = () => {
      const wrapRect = wrap.getBoundingClientRect();
      const pts = nodeRefs.current
        .map((node) => {
          if (!node) return null;
          const r = node.getBoundingClientRect();
          return {
            x: r.left - wrapRect.left + r.width / 2,
            y: r.top - wrapRect.top + r.height / 2,
          };
        })
        .filter(Boolean);

      if (pts.length < 2) return;

      const isMobile = wrapRect.width < 768;
      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[i];
        const p1 = pts[i + 1];
        const dy = p1.y - p0.y;
        if (isMobile) {
          // Stay beside the card, then sweep cleanly across the gap between cards
          const y1 = p0.y + dy * 0.74;
          const y2 = p0.y + dy * 0.56;
          d += ` C ${p0.x.toFixed(1)} ${y1.toFixed(1)}, ${p1.x.toFixed(1)} ${y2.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
        } else {
          const midY = (p0.y + p1.y) / 2;
          d += ` C ${p0.x.toFixed(1)} ${midY.toFixed(1)}, ${p1.x.toFixed(1)} ${midY.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
        }
      }

      setSnakeGeo({
        width: Math.max(1, Math.round(wrapRect.width)),
        height: Math.max(1, Math.round(wrapRect.height)),
        d,
      });
    };

    computePath();
    const ro = new ResizeObserver(computePath);
    ro.observe(wrap);
    window.addEventListener('resize', computePath);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', computePath);
    };
  }, []);

  // Continuous 3-designation GSAP rotation in the section headline
  useEffect(() => {
    const interval = setInterval(() => {
      if (!rotatingWordRef.current) return;
      gsap.to(rotatingWordRef.current, {
        y: -18,
        rotateX: 42,
        opacity: 0,
        duration: 0.36,
        ease: 'power2.in',
        transformPerspective: 800,
        onComplete: () => {
          setWordIndex((prev) => (prev + 1) % HEADER_ROTATING_WORDS.length);
          if (!rotatingWordRef.current) return;
          gsap.fromTo(
            rotatingWordRef.current,
            { y: 20, rotateX: -42, opacity: 0 },
            {
              y: 0,
              rotateX: 0,
              opacity: 1,
              duration: 0.55,
              ease: 'back.out(1.4)',
              transformPerspective: 800,
            }
          );
        },
      });
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const snakePath = snakePathRef.current;
      const snakeGlow = snakeGlowPathRef.current;
      const orb = snakeOrbRef.current;
      const orbHalo = snakeOrbHaloRef.current;

      // GSAP Scroll-Scrubbed Snake Wave Draw + Traveling Energy Orb
      if (snakePath && snakeGeo.d) {
        const totalLen = snakePath.getTotalLength();
        if (totalLen > 0) {
          gsap.set([snakePath, snakeGlow], {
            strokeDasharray: totalLen,
            strokeDashoffset: totalLen,
          });

          const startPt = snakePath.getPointAtLength(0);
          if (orb && orbHalo) {
            gsap.set([orb, orbHalo], { attr: { cx: startPt.x, cy: startPt.y }, opacity: 1 });
          }

          gsap.to([snakePath, snakeGlow], {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '.process-timeline-wrapper',
              start: 'top 65%',
              end: 'bottom 55%',
              scrub: 0.65,
              onUpdate: (self) => {
                if (!orb || !orbHalo) return;
                const pt = snakePath.getPointAtLength(self.progress * totalLen);
                orb.setAttribute('cx', pt.x.toFixed(1));
                orb.setAttribute('cy', pt.y.toFixed(1));
                orbHalo.setAttribute('cx', pt.x.toFixed(1));
                orbHalo.setAttribute('cy', pt.y.toFixed(1));
              },
            },
          });
        }
      }

      // 1. Continuous Scroll-In-View Choreography for Section Header
      //    (Eyebrow -> Typing Title -> Fade Subtitle -> Bouncy 5 Step Pills)
      if (headerRef.current) {
        const eyebrowEl = headerRef.current.querySelector('.cp-eyebrow');
        const subtitleEl = headerRef.current.querySelector('.cp-subtitle');
        const rotatingSlotEl = headerRef.current.querySelector('.cp-rotating-slot');
        const pillItems = headerRef.current.querySelectorAll('.cp-pill-item');
        const headerTl = gsap.timeline({ paused: true });
        const typeCounter = { chars: 0 };

        if (eyebrowEl) {
          headerTl.fromTo(
            eyebrowEl,
            { opacity: 0, y: -12 },
            { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
            0
          );
        }

        // Typing animation for "From System Blueprint to"
        headerTl.to(
          typeCounter,
          {
            chars: HEADER_PREFIX_TEXT.length,
            duration: 1.0,
            ease: 'none',
            onStart: () => {
              if (typedPrefixRef.current) typedPrefixRef.current.textContent = '';
            },
            onUpdate: () => {
              if (typedPrefixRef.current) {
                typedPrefixRef.current.textContent = HEADER_PREFIX_TEXT.slice(
                  0,
                  Math.round(typeCounter.chars)
                );
              }
            },
          },
          0.18
        );

        if (rotatingSlotEl) {
          headerTl.fromTo(
            rotatingSlotEl,
            { opacity: 0, y: 16, scale: 0.94 },
            { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.5)' },
            0.85
          );
        }

        // Smooth fade animation for subtitle
        if (subtitleEl) {
          headerTl.fromTo(
            subtitleEl,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.85, ease: 'power2.out' },
            1.0
          );
        }

        // Bouncy elastic animation for the 5 step badges
        if (pillItems.length > 0) {
          headerTl.fromTo(
            pillItems,
            { opacity: 0, y: 26, scale: 0.45 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.85,
              stagger: 0.1,
              ease: 'elastic.out(1, 0.55)',
            },
            1.15
          );
        }

        ScrollTrigger.create({
          trigger: headerRef.current,
          start: 'top 84%',
          end: 'bottom 15%',
          onEnter: () => headerTl.restart(true),
          onEnterBack: () => headerTl.restart(true),
        });

        ScrollTrigger.create({
          trigger: headerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          onLeave: () => headerTl.pause(0),
          onLeaveBack: () => headerTl.pause(0),
        });
      }

      // 2. Continuous Per-Element Sequential Scroll-In-View Choreography for Every Step
      const stepNodes = gsap.utils.toArray('.process-step-item');
      stepNodes.forEach((stepEl, idx) => {
        const isEven = idx % 2 === 0;
        const badgeNode = stepEl.querySelector('.cp-step-node');
        const cardShell = stepEl.querySelector('.cp-card-shell');
        const cardTop = stepEl.querySelector('.cp-card-top');
        const cardTitle = stepEl.querySelector('.cp-card-title');
        const cardDesc = stepEl.querySelector('.cp-card-desc');
        const pills = stepEl.querySelectorAll('.cp-card-pill');
        const cardFooter = stepEl.querySelector('.cp-card-footer');
        const sideNum = stepEl.querySelector('.cp-side-num');

        const stepTl = gsap.timeline({ paused: true });

        if (badgeNode) {
          stepTl.fromTo(
            badgeNode,
            { opacity: 0, scale: 0.5 },
            { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.8)' },
            0
          );
        }

        if (cardShell) {
          stepTl.fromTo(
            cardShell,
            {
              opacity: 0,
              x: isEven ? -28 : 28,
              y: 26,
              rotateY: isEven ? 7 : -7,
              transformPerspective: 1000,
            },
            {
              opacity: 1,
              x: 0,
              y: 0,
              rotateY: 0,
              duration: 0.72,
              ease: 'power3.out',
            },
            0.08
          );
        }

        if (cardTop) {
          stepTl.fromTo(
            cardTop,
            { opacity: 0, y: -10 },
            { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
            0.24
          );
        }

        if (cardTitle) {
          stepTl.fromTo(
            cardTitle,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
            0.32
          );
        }

        if (cardDesc) {
          stepTl.fromTo(
            cardDesc,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
            0.42
          );
        }

        if (pills.length > 0) {
          stepTl.fromTo(
            pills,
            { opacity: 0, y: 10, scale: 0.86 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.4,
              stagger: 0.08,
              ease: 'back.out(1.5)',
            },
            0.52
          );
        }

        if (cardFooter) {
          stepTl.fromTo(
            cardFooter,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
            0.66
          );
        }

        if (sideNum) {
          stepTl.fromTo(
            sideNum,
            { opacity: 0, x: isEven ? 24 : -24 },
            { opacity: 0.5, x: 0, duration: 0.7, ease: 'power3.out' },
            0.25
          );
        }

        ScrollTrigger.create({
          trigger: stepEl,
          start: 'top 82%',
          end: 'bottom 18%',
          onEnter: () => {
            setActiveStep(idx);
            stepTl.restart(true);
          },
          onEnterBack: () => {
            setActiveStep(idx);
            stepTl.restart(true);
          },
        });

        ScrollTrigger.create({
          trigger: stepEl,
          start: 'top bottom',
          end: 'bottom top',
          onLeave: () => stepTl.pause(0),
          onLeaveBack: () => stepTl.pause(0),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [snakeGeo.d]);

  // Subtle 3D Hover Tilt Handler
  const handleTiltMove = (e, el) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y - rect.height / 2) / (rect.height / 2)) * -5.5;
    const ry = ((x - rect.width / 2) / (rect.width / 2)) * 5.5;
    el.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  };

  const handleTiltReset = (el) => {
    el.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-28 sm:py-36 overflow-hidden bg-[#06050c]"
    >
      {/* Atmospheric Lavender / Purple Glows */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[780px] h-[380px] rounded-full bg-purple-700/15 blur-[150px] pointer-events-none" />
      <div className="absolute top-1/2 -left-40 w-[500px] h-[500px] rounded-full bg-fuchsia-600/10 blur-[160px] pointer-events-none" />
      <div className="absolute bottom-20 -right-40 w-[540px] h-[540px] rounded-full bg-indigo-600/15 blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-3xl mx-auto text-center mb-20 sm:mb-28">
          <p className="cp-eyebrow text-[11px] font-mono tracking-[0.36em] uppercase text-purple-300/75 mb-4 opacity-0">
            03. ENGINEERING WORKFLOW
          </p>
          <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-white leading-[1.22] mb-5">
            <span ref={typedPrefixRef} />
            <span
              aria-hidden="true"
              className="inline-block w-[2px] h-[0.82em] bg-purple-300/80 ml-1 align-middle animate-pulse"
            />{' '}
            <span className="cp-rotating-slot inline-block py-1 opacity-0">
              <span
                ref={rotatingWordRef}
                className="inline-block text-lavender-glow font-bold whitespace-nowrap"
              >
                {HEADER_ROTATING_WORDS[wordIndex]}
              </span>
            </span>
          </h2>
          <p className="cp-subtitle text-sm sm:text-base text-slate-300/75 leading-relaxed max-w-2xl mx-auto opacity-0">
            A five-stage full-stack software engineering workflow built for resilient architecture,
            sub-second speed, hardened security, and automated cloud delivery.
          </p>

          {/* Interactive Bouncy Step Quick-Jump Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-8">
            {PROCESS_STEPS.map((s, idx) => (
              <button
                key={s.number}
                onClick={() => {
                  setActiveStep(idx);
                  document
                    .getElementById(`process-step-${s.number}`)
                    ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                className={`cp-pill-item px-4 py-1.5 rounded-full text-[11px] font-mono tracking-[0.18em] uppercase transition-colors duration-300 opacity-0 ${
                  activeStep === idx
                    ? 'bg-gradient-to-r from-purple-500/35 to-pink-500/35 border border-purple-300/60 text-white shadow-[0_0_25px_rgba(192,132,252,0.35)]'
                    : 'bg-white/[0.03] border border-white/10 text-white/55 hover:text-white hover:border-purple-400/30'
                }`}
              >
                {s.number} {s.phase}
              </button>
            ))}
          </div>
        </div>

        {/* 5-Step Serpentine S-Wave Glowing Journey */}
        <div ref={timelineWrapRef} className="process-timeline-wrapper relative max-w-5xl mx-auto">
          {/* Snake-Like S-Wave SVG Motion Path */}
          {snakeGeo.d && (
            <svg
              aria-hidden="true"
              width={snakeGeo.width}
              height={snakeGeo.height}
              viewBox={`0 0 ${snakeGeo.width} ${snakeGeo.height}`}
              className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
            >
              <defs>
                <linearGradient id="snake-wave-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#c084fc" />
                  <stop offset="50%" stopColor="#e879f9" />
                  <stop offset="100%" stopColor="#67e8f9" />
                </linearGradient>
              </defs>
              {/* Static Dim Snake Track */}
              <path
                d={snakeGeo.d}
                fill="none"
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Soft Ambient Wave Glow */}
              <path
                ref={snakeGlowPathRef}
                d={snakeGeo.d}
                fill="none"
                stroke="url(#snake-wave-grad)"
                strokeWidth="10"
                strokeLinecap="round"
                opacity="0.22"
                style={{ filter: 'blur(6px)' }}
              />
              {/* Crisp Foreground Snake Beam */}
              <path
                ref={snakePathRef}
                d={snakeGeo.d}
                fill="none"
                stroke="url(#snake-wave-grad)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Traveling Glowing Leading Orb */}
              <circle
                ref={snakeOrbHaloRef}
                r="14"
                fill="rgba(216, 180, 254, 0.28)"
                opacity="0"
              />
              <circle
                ref={snakeOrbRef}
                r="5.5"
                fill="#ffffff"
                opacity="0"
              />
            </svg>
          )}

          <div className="space-y-16 sm:space-y-24">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isEven = idx % 2 === 0;
              const isActive = activeStep === idx;

              return (
                <div
                  key={step.number}
                  id={`process-step-${step.number}`}
                  onClick={() => setActiveStep(idx)}
                  className={`process-step-item relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  } gap-8 md:gap-14 cursor-pointer`}
                >
                  {/* Glowing Node Anchored on Alternating Left/Right S-Wave Crests */}
                  <button
                    ref={(el) => {
                      nodeRefs.current[idx] = el;
                    }}
                    type="button"
                    aria-label={`Select step ${step.number}: ${step.phase}`}
                    onClick={() => setActiveStep(idx)}
                    className={`cp-step-node absolute ${
                      isEven
                        ? 'left-5 md:left-[43%]'
                        : 'left-[calc(100%-1.25rem)] md:left-[57%]'
                    } -translate-x-1/2 top-8 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                      isActive
                        ? 'bg-[#120b24] border-2 border-purple-300 shadow-[0_0_35px_rgba(216,180,254,0.85)] scale-110'
                        : 'bg-[#0b0816] border border-purple-400/30 hover:border-purple-300/70'
                    }`}
                  >
                    <span className="text-xs font-mono font-bold text-purple-200">
                      {step.number}
                    </span>
                  </button>

                  {/* Card Column following alternating Left/Right S-Wave */}
                  <div
                    className={`relative z-10 w-full md:w-[calc(50%-4.5rem)] ${
                      isEven ? 'pl-14 pr-1 md:pl-0 md:pr-4' : 'pr-14 pl-1 md:pr-0 md:pl-4'
                    }`}
                  >
                    <div
                      onMouseMove={(e) => handleTiltMove(e, e.currentTarget)}
                      onMouseLeave={(e) => handleTiltReset(e.currentTarget)}
                      className={`cp-card-shell cinematic-card rounded-3xl p-7 sm:p-9 transition-all duration-300 ${
                        isActive
                          ? 'border-purple-300/45 shadow-[0_25px_75px_-12px_rgba(168,85,247,0.28)]'
                          : ''
                      }`}
                    >
                      {/* Step Eyebrow & Icon */}
                      <div className="cp-card-top flex items-center justify-between mb-5">
                        <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-400/25">
                          <span className="text-[11px] font-mono tracking-[0.22em] text-purple-300 uppercase">
                            STEP {step.number}
                          </span>
                        </div>
                        <div className="w-10 h-10 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-purple-300">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>

                      {/* Step Title */}
                      <h3 className="cp-card-title text-2xl sm:text-3xl font-semibold text-white tracking-tight mb-2">
                        {step.phase}{' '}
                        <span className="text-lavender-glow font-normal">
                          — {step.subtitle}
                        </span>
                      </h3>

                      <p className="cp-card-desc text-sm sm:text-[15px] text-slate-300/80 leading-relaxed mb-6">
                        {step.description}
                      </p>

                      {/* Deliverables Pills */}
                      <div className="flex flex-wrap gap-2 mb-7">
                        {step.deliverables.map((item) => (
                          <span
                            key={item}
                            className="cp-card-pill px-3 py-1 rounded-full text-[11px] font-mono text-purple-200/85 bg-white/[0.04] border border-white/[0.08]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      {/* Functional Interactive Action Button */}
                      <div className="cp-card-footer pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3">
                        <a
                          href={step.targetSection}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            document
                              .querySelector(step.targetSection)
                              ?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="group/btn inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono tracking-[0.16em] sm:tracking-[0.2em] uppercase text-purple-300 hover:text-white transition-colors"
                        >
                          <span>{step.actionLabel}</span>
                          <span className="w-7 h-7 rounded-full bg-purple-500/20 border border-purple-400/30 flex items-center justify-center shrink-0 group-hover/btn:bg-purple-500 group-hover/btn:rotate-45 transition-all duration-300">
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </a>

                        <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-white/35 whitespace-nowrap shrink-0">
                          0{idx + 1} / 05
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Opposite Spacer Column for Asymmetrical Balance */}
                  <div className="hidden md:flex md:w-[calc(50%-3.5rem)] items-center justify-center py-8">
                    <div
                      className={`cp-side-num text-right ${
                        isEven ? 'md:text-left' : 'md:text-right'
                      } w-full px-6 opacity-50`}
                    >
                      <span className="text-6xl lg:text-7xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-purple-300/25 to-transparent select-none font-mono">
                        {step.number}
                      </span>
                      <p className="text-xs font-mono tracking-[0.3em] uppercase text-purple-300/50 mt-1">
                        {step.phase} Phase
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
