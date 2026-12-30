import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIALS = [
  {
    index: '01',
    quote:
      'Abu Kalam rebuilt our entire storefront with a one-page checkout and automated Steadfast & Pathao courier dispatch. Order processing time dropped dramatically and our Facebook CAPI attribution became crystal clear.',
    author: 'Tariqul Islam',
    role: 'Founder',
    company: 'Amader Bazar Shop',
    projectTag: 'E-Commerce • MERN Stack',
    impact: '1-Page Checkout & 3 Courier APIs',
  },
  {
    index: '02',
    quote:
      'Our UK commercial cleaning bookings increased within weeks of launch. The instant quote calculator and executive dashboard gave our operations team complete visibility without any manual spreadsheet work.',
    author: 'James Thornton',
    role: 'Managing Director',
    company: '1971 Cleaning Service Ltd (UK)',
    projectTag: 'Web Platform • Quote Engine',
    impact: '+28% Booking Conversion',
  },
  {
    index: '03',
    quote:
      'From real-time Socket.io tournament lobbies to wallet ledger security, every milestone was delivered cleanly and on schedule. The mobile performance stays rock-solid even during peak tournament hours.',
    author: 'Tanvir Ahmed',
    role: 'Product Lead',
    company: 'TK Gaming Online',
    projectTag: 'Multiplayer • Socket.io',
    impact: '3 Live Real-Time Modes',
  },
  {
    index: '04',
    quote:
      'The multi-session laser package tracker and therapist calendar transformed how our clinic schedules clients. Our staff adopted the portal immediately because the interface is fast and intuitive.',
    author: 'Nadia Rahman',
    role: 'Operations Head',
    company: 'Aura Parlor & Laser Center',
    projectTag: 'Clinic SaaS • JWT Portal',
    impact: 'Multi-Session Package Tracking',
  },
  {
    index: '05',
    quote:
      'Clean code, zero bloat, and sharp attention to Core Web Vitals. Our slide-over cart drawer and automated order tracking cut support tickets in half during high-volume product drops.',
    author: 'Farhan Kabir',
    role: 'Co-Founder',
    company: 'Unicdropex',
    projectTag: 'Dropshipping • High Conversion',
    impact: 'Automated Order Milestones',
  },
  {
    index: '06',
    quote:
      'Rare combination of backend engineering discipline and Three.js / GSAP motion craft. He takes ownership of the entire stack—from MongoDB indexing to 60fps frontend animations.',
    author: 'Daniel Mercer',
    role: 'Technical Advisor',
    company: 'Northbridge Digital',
    projectTag: 'Full-Stack & 3D Web',
    impact: '60 FPS WebGL & Architecture',
  },
];

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const stageRef = useRef(null);
  const slideContentRef = useRef(null);

  const current = TESTIMONIALS[activeIdx];

  const goPrev = () => {
    setActiveIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const goNext = () => {
    setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  // Auto-advance every 6s when not hovered
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  // Safe GSAP Scroll-In-View Choreography (never stuck at opacity: 0)
  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const stage = stageRef.current;
    if (!section || !header || !stage) return;

    const ctx = gsap.context(() => {
      const playEntrance = () => {
        gsap.fromTo(
          header.children,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.09,
            ease: 'power3.out',
            overwrite: 'auto',
          }
        );
        gsap.fromTo(
          stage,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            delay: 0.12,
            ease: 'power3.out',
            overwrite: 'auto',
          }
        );
      };

      ScrollTrigger.create({
        trigger: section,
        start: 'top 90%',
        end: 'bottom 10%',
        onEnter: playEntrance,
        onEnterBack: playEntrance,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Crisp GSAP slide transition whenever activeIdx changes
  useEffect(() => {
    const content = slideContentRef.current;
    if (!content) return;

    gsap.fromTo(
      content.querySelectorAll('.slide-anim'),
      { opacity: 0, y: 14 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power3.out',
        overwrite: 'auto',
      }
    );
  }, [activeIdx]);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-28 sm:py-36 bg-[#06050c] overflow-x-clip"
    >
      {/* Subtle Cosmic Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 50% at 75% 40%, rgba(124, 58, 237, 0.12) 0%, rgba(6, 5, 12, 0) 70%), radial-gradient(ellipse 60% 45% at 20% 80%, rgba(76, 29, 149, 0.1) 0%, rgba(6, 5, 12, 0) 70%)',
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-[1640px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Editorial Header + Slider Controls */}
        <div
          ref={headerRef}
          className="mb-12 sm:mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.9)]" />
              <span className="font-mono text-xs uppercase tracking-[0.26em] text-violet-300">
                07. Client Feedback
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-[50px] font-extrabold tracking-tight text-white leading-[1.08]">
              Trusted by Founders &amp;{' '}
              <span className="text-lavender-glow">Product Teams</span>
            </h2>
          </div>

          {/* Slider Prev / Counter / Next Controls */}
          <div className="flex items-center gap-4 self-start lg:self-end">
            <span className="font-mono text-xs tracking-[0.2em] text-slate-400 mr-2">
              <span className="text-white font-semibold">{current.index}</span> /{' '}
              {String(TESTIMONIALS.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.04] ring-1 ring-white/[0.1] text-slate-200 transition-all hover:bg-violet-600 hover:ring-violet-500 hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.04] ring-1 ring-white/[0.1] text-slate-200 transition-all hover:bg-violet-600 hover:ring-violet-500 hover:text-white cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main Interactive Spotlight Slider Stage */}
        <div
          ref={stageRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative rounded-3xl bg-[#0e0d1a]/95 ring-1 ring-white/[0.08] p-7 sm:p-12 lg:p-16 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)] overflow-hidden"
        >
          <div ref={slideContentRef} className="relative z-10">
            {/* Top Scope & Impact Row */}
            <div className="slide-anim flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/[0.07]">
              <div className="flex items-center gap-3">
                <Quote className="h-6 w-6 text-violet-400" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-purple-200/85">
                  {current.projectTag}
                </span>
              </div>

              <span className="font-mono text-xs text-slate-300 border-l-2 border-violet-400/60 pl-3">
                {current.impact}
              </span>
            </div>

            {/* Large Editorial Quote */}
            <blockquote className="slide-anim mt-8 sm:mt-10 text-xl sm:text-2xl lg:text-[32px] font-medium leading-[1.42] tracking-tight text-white max-w-5xl">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            {/* Author Row */}
            <div className="slide-anim mt-10 sm:mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {current.author}
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  {current.role} —{' '}
                  <span className="text-purple-300">{current.company}</span>
                </p>
              </div>

              {/* Slide Progress Dots */}
              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.index}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    aria-label={`Show testimonial ${t.index}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      i === activeIdx
                        ? 'w-10 bg-violet-500 shadow-[0_0_12px_rgba(139,92,246,0.7)]'
                        : 'w-2.5 bg-white/15 hover:bg-white/35'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Interactive Client Selector Strip */}
          <div className="mt-12 pt-8 border-t border-white/[0.07] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {TESTIMONIALS.map((t, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={t.index}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`text-left rounded-xl px-3.5 py-3 transition-all duration-300 cursor-pointer ${
                    active
                      ? 'bg-violet-600/20 ring-1 ring-violet-400/50'
                      : 'bg-white/[0.02] hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] ${
                        active ? 'text-violet-300' : 'text-slate-500'
                      }`}
                    >
                      {t.index}
                    </span>
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                    )}
                  </div>
                  <p
                    className={`mt-1.5 text-xs font-semibold truncate ${
                      active ? 'text-white' : 'text-slate-300/80'
                    }`}
                  >
                    {t.company}
                  </p>
                  <p className="text-[11px] text-slate-400 truncate mt-0.5">
                    {t.author}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
