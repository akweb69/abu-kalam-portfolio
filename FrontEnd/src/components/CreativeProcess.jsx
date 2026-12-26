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
  const progressLineRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate glowing vertical path fill on scroll
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { height: '0%' },
          {
            height: '100%',
            ease: 'none',
            scrollTrigger: {
              trigger: '.process-timeline-wrapper',
              start: 'top 65%',
              end: 'bottom 55%',
              scrub: 0.6,
            },
          }
        );
      }

      // Animate each step card & update active index on scroll
      const stepNodes = gsap.utils.toArray('.process-step-item');
      stepNodes.forEach((node, idx) => {
        gsap.fromTo(
          node,
          { opacity: 0.25, y: 45 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: node,
              start: 'top 78%',
              end: 'bottom 45%',
              onEnter: () => setActiveStep(idx),
              onEnterBack: () => setActiveStep(idx),
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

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
        <div className="max-w-2xl mx-auto text-center mb-20 sm:mb-28">
          <p className="text-[11px] font-mono tracking-[0.36em] uppercase text-purple-300/75 mb-4">
            03. ENGINEERING WORKFLOW
          </p>
          <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-white leading-[1.12] mb-5">
            From System Blueprint to{' '}
            <span className="text-lavender-glow font-bold">Production Scale</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300/75 leading-relaxed">
            A five-stage full-stack software engineering workflow built for resilient architecture,
            sub-second speed, hardened security, and automated cloud delivery.
          </p>

          {/* Interactive Step Quick-Jump Pills */}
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
                className={`px-4 py-1.5 rounded-full text-[11px] font-mono tracking-[0.18em] uppercase transition-all duration-300 ${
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

        {/* 5-Step Vertical Glowing Journey */}
        <div className="process-timeline-wrapper relative max-w-5xl mx-auto">
          {/* Background Static Spine */}
          <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-4 bottom-4 w-[2px] bg-white/[0.08]" />

          {/* Scroll-Responsive Glowing Lavender/Pink Spine */}
          <div
            ref={progressLineRef}
            className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-4 w-[2px] bg-gradient-to-b from-purple-400 via-fuchsia-400 to-cyan-300 shadow-[0_0_20px_rgba(216,180,254,0.9)]"
          />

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
                  {/* Glowing Center Node on the Spine */}
                  <button
                    type="button"
                    aria-label={`Select step ${step.number}: ${step.phase}`}
                    onClick={() => setActiveStep(idx)}
                    className={`absolute left-6 md:left-1/2 -translate-x-1/2 top-8 z-20 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                      isActive
                        ? 'bg-[#120b24] border-2 border-purple-300 shadow-[0_0_35px_rgba(216,180,254,0.85)] scale-110'
                        : 'bg-[#0b0816] border border-purple-400/30 hover:border-purple-300/70'
                    }`}
                  >
                    <span className="text-xs font-mono font-bold text-purple-200">
                      {step.number}
                    </span>
                  </button>

                  {/* Card Column (50% width on desktop) */}
                  <div className="w-full md:w-[calc(50%-3.5rem)] pl-16 md:pl-0">
                    <div
                      onMouseMove={(e) => handleTiltMove(e, e.currentTarget)}
                      onMouseLeave={(e) => handleTiltReset(e.currentTarget)}
                      className={`cinematic-card rounded-3xl p-7 sm:p-9 transition-all duration-300 ${
                        isActive
                          ? 'border-purple-300/45 shadow-[0_25px_75px_-12px_rgba(168,85,247,0.28)]'
                          : ''
                      }`}
                    >
                      {/* Step Eyebrow & Icon */}
                      <div className="flex items-center justify-between mb-5">
                        <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-400/25">
                          <span className="text-[11px] font-mono tracking-[0.22em] text-purple-300 uppercase">
                            STEP {step.number}
                          </span>
                        </div>
                        <div className="w-10 h-10 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-purple-300">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>

                      {/* Step Title: e.g. 01 Discover — Ideas & Inspiration */}
                      <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight mb-2">
                        {step.phase}{' '}
                        <span className="text-lavender-glow font-normal">
                          — {step.subtitle}
                        </span>
                      </h3>

                      <p className="text-sm sm:text-[15px] text-slate-300/80 leading-relaxed mb-6">
                        {step.description}
                      </p>

                      {/* Deliverables Pills */}
                      <div className="flex flex-wrap gap-2 mb-7">
                        {step.deliverables.map((item) => (
                          <span
                            key={item}
                            className="px-3 py-1 rounded-full text-[11px] font-mono text-purple-200/85 bg-white/[0.04] border border-white/[0.08]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      {/* Functional Interactive Action Button */}
                      <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between">
                        <a
                          href={step.targetSection}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            document
                              .querySelector(step.targetSection)
                              ?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="group/btn inline-flex items-center gap-2.5 text-xs font-mono tracking-[0.2em] uppercase text-purple-300 hover:text-white transition-colors"
                        >
                          <span>{step.actionLabel}</span>
                          <span className="w-7 h-7 rounded-full bg-purple-500/20 border border-purple-400/30 flex items-center justify-center group-hover/btn:bg-purple-500 group-hover/btn:rotate-45 transition-all duration-300">
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </a>

                        <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-white/35">
                          0{idx + 1} / 05
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Opposite Spacer Column for Asymmetrical Balance */}
                  <div className="hidden md:flex md:w-[calc(50%-3.5rem)] items-center justify-center py-8">
                    <div
                      className={`text-right ${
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
