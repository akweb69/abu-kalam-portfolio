import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CAPABILITIES = [
  {
    id: 'ecommerce',
    num: '01',
    title: 'Commerce & Checkout Systems',
    scope: 'Storefront Architecture • Payment & Courier Automation',
    cadence: '2 – 4 Weeks',
    summary:
      'High-throughput storefronts engineered for conversion—combining sub-second product browsing, one-page checkout flows, and automated courier & server-side tracking.',
    architecture: [
      'One-page checkout & slide-over cart state',
      'Steadfast, Pathao, RedX & Stripe Connect APIs',
      'Facebook Pixel + CAPI server-side deduplication',
      'Role-based inventory & order operations suite',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'Redis', 'Stripe'],
  },
  {
    id: 'saas',
    num: '02',
    title: 'Full-Stack SaaS & Internal Platforms',
    scope: 'Multi-Tenant Systems • Data & Role Security',
    cadence: '3 – 6 Weeks',
    summary:
      'Production SaaS applications and executive dashboards built around clean REST/GraphQL contracts, granular permissions, and reliable MongoDB Atlas data pipelines.',
    architecture: [
      'JWT / OAuth2 & role-based access control',
      'Real-time analytics & automated CSV/PDF exports',
      'Subscription billing, webhooks & audit logs',
      'Modular TypeScript / Node.js service layers',
    ],
    stack: ['TypeScript', 'Next.js', 'Express', 'PostgreSQL', 'MongoDB'],
  },
  {
    id: 'motion',
    num: '03',
    title: 'Interactive 3D & Motion Engineering',
    scope: 'WebGL Experiences • Scroll Choreography',
    cadence: '1 – 3 Weeks',
    summary:
      'Distinctive product launches and brand experiences pairing Three.js WebGL scenes and custom GLSL shaders with 60fps GSAP ScrollTrigger choreography.',
    architecture: [
      'Custom Three.js scenes & interactive 3D rigs',
      'GLSL fragment shaders & GPU-friendly particles',
      'GSAP ScrollTrigger & Lenis scroll synchronization',
      'Mobile frame-budget & Core Web Vitals tuning',
    ],
    stack: ['Three.js', 'GLSL', 'GSAP', 'Lenis', 'Tailwind'],
  },
  {
    id: 'realtime',
    num: '04',
    title: 'Real-Time APIs & Cloud Infrastructure',
    scope: 'Low-Latency Backends • Zero-Downtime Scale',
    cadence: '1 – 3 Weeks',
    summary:
      'Resilient backend services engineered for concurrency—featuring Socket.io state synchronization, database indexing, and containerized CI/CD deployment.',
    architecture: [
      'Socket.io live rooms, wallets & event streams',
      'MongoDB Atlas indexing & aggregation tuning',
      'Dockerized CI/CD pipelines & cloud scaling',
      'Rate limiting, health checks & error telemetry',
    ],
    stack: ['Node.js', 'Socket.io', 'Docker', 'AWS', 'Nginx'],
  },
];

export default function Services() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const listRef = useRef(null);
  const previewCardRef = useRef(null);

  const activeCap = CAPABILITIES[activeIdx];

  // Continuous GSAP Scroll-In-View Choreography (replays cleanly on enter & enterBack)
  useEffect(() => {
    const section = sectionRef.current;
    const leftCol = leftColRef.current;
    const list = listRef.current;
    if (!section || !leftCol || !list) return;

    const ctx = gsap.context(() => {
      const rows = list.querySelectorAll('.cap-row');
      const lines = list.querySelectorAll('.cap-hairline');

      const tl = gsap.timeline({ paused: true });

      tl.fromTo(
        leftCol.querySelectorAll('.cap-left-anim'),
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
        }
      )
        .fromTo(
          lines,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.inOut',
          },
          '-=0.55'
        )
        .fromTo(
          rows,
          { opacity: 0, x: 24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power3.out',
          },
          '-=0.55'
        );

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

  // Crisp GSAP transition when switching active capability blueprint
  useEffect(() => {
    const card = previewCardRef.current;
    if (!card) return;

    gsap.fromTo(
      card.querySelectorAll('.bp-animate'),
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.35, stagger: 0.04, ease: 'power2.out' }
    );
  }, [activeIdx]);

  const scrollToContact = () => {
    const footerEl = document.querySelector('#footer');
    if (footerEl) {
      footerEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-28 sm:py-36 bg-[#06050c] overflow-x-clip"
    >
      {/* Subtle Architectural Backdrop Glow */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 45% at 18% 32%, rgba(109, 40, 217, 0.12) 0%, rgba(6, 5, 12, 0) 70%), radial-gradient(ellipse 55% 45% at 85% 75%, rgba(76, 29, 149, 0.09) 0%, rgba(6, 5, 12, 0) 70%)',
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-[1640px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT COLUMN: Sticky Editorial Anchor + Live Architectural Blueprint */}
          <div ref={leftColRef} className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="cap-left-anim inline-flex items-center gap-2.5 mb-4">
              <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.9)]" />
              <span className="font-mono text-xs uppercase tracking-[0.28em] text-violet-300">
                06. Services &amp; Capabilities
              </span>
            </div>

            <h2 className="cap-left-anim text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
              Systems Engineered{' '}
              <span className="text-lavender-glow">for Longevity</span>
            </h2>

            <p className="cap-left-anim mt-4 text-sm sm:text-base text-slate-300/80 leading-relaxed max-w-md">
              Select a discipline to inspect the architectural deliverables, delivery cadence, and core production stack.
            </p>

            {/* Interactive Blueprint Readout (Zero Card-Grid Clutter) */}
            <div
              ref={previewCardRef}
              className="cap-left-anim mt-8 rounded-2xl bg-[#0d0c18]/90 ring-1 ring-white/[0.07] p-6 sm:p-7 backdrop-blur-xl"
            >
              <div className="bp-animate flex items-center justify-between border-b border-white/[0.07] pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-violet-300">
                  Blueprint {activeCap.num}
                </span>
                <span className="font-mono text-xs text-slate-400">
                  Typical Delivery: {activeCap.cadence}
                </span>
              </div>

              <h3 className="bp-animate mt-5 text-lg sm:text-xl font-bold text-white tracking-tight">
                {activeCap.title}
              </h3>

              <ul className="bp-animate mt-4 space-y-2.5 border-l border-violet-500/40 pl-4">
                {activeCap.architecture.map((line, i) => (
                  <li
                    key={i}
                    className="text-xs sm:text-sm text-slate-300 leading-relaxed"
                  >
                    {line}
                  </li>
                ))}
              </ul>

              <div className="bp-animate mt-6 flex flex-wrap items-center gap-2">
                {activeCap.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[10.5px] text-slate-300 bg-white/[0.05] px-2.5 py-1 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="bp-animate mt-6 pt-5 border-t border-white/[0.07] flex items-center justify-between">
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-violet-500 cursor-pointer"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-slate-500">
                  Direct Collaboration
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Hairline-Separated Interactive Capability Index */}
          <div ref={listRef} className="lg:col-span-7">
            {CAPABILITIES.map((cap, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div key={cap.id} className="relative">
                  <div className="cap-hairline h-px w-full bg-white/[0.1]" />

                  <button
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    className="cap-row group w-full text-left py-8 sm:py-10 px-2 sm:px-4 transition-colors duration-300 cursor-pointer focus:outline-none"
                  >
                    <div className="flex items-start justify-between gap-6">
                      <div className="flex items-start gap-5 sm:gap-8">
                        <span
                          className={`font-mono text-sm sm:text-base font-semibold pt-1.5 transition-colors duration-300 ${
                            isActive
                              ? 'text-violet-400'
                              : 'text-slate-600 group-hover:text-slate-400'
                          }`}
                        >
                          {cap.num}
                        </span>

                        <div>
                          <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-slate-400 mb-2">
                            {cap.scope}
                          </p>
                          <h3
                            className={`text-2xl sm:text-3xl lg:text-[32px] font-bold tracking-tight transition-colors duration-300 ${
                              isActive
                                ? 'text-white'
                                : 'text-slate-300/85 group-hover:text-white'
                            }`}
                          >
                            {cap.title}
                          </h3>
                          <p
                            className={`mt-3 text-sm sm:text-[15px] leading-relaxed max-w-2xl transition-colors duration-300 ${
                              isActive ? 'text-slate-300' : 'text-slate-400/80'
                            }`}
                          >
                            {cap.summary}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`mt-2 shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 ${
                          isActive
                            ? 'bg-violet-600 text-white rotate-45 shadow-[0_0_24px_rgba(124,58,237,0.5)]'
                            : 'bg-white/[0.04] text-slate-400 group-hover:bg-white/[0.1] group-hover:text-white'
                        }`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </button>
                </div>
              );
            })}
            <div className="cap-hairline h-px w-full bg-white/[0.1]" />
          </div>
        </div>
      </div>
    </section>
  );
}
