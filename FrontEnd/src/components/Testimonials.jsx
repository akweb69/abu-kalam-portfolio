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
  },
  {
    index: '02',
    quote:
      'Our UK commercial cleaning bookings increased within weeks of launch. The instant quote calculator and executive dashboard gave our operations team complete visibility without any manual spreadsheet work.',
    author: 'James Thornton',
    role: 'Managing Director',
    company: '1971 Cleaning Service Ltd (UK)',
    projectTag: 'Web Platform • Quote Engine',
  },
  {
    index: '03',
    quote:
      'From real-time Socket.io tournament lobbies to wallet ledger security, every milestone was delivered cleanly and on schedule. The mobile performance stays rock-solid even during peak tournament hours.',
    author: 'Tanvir Ahmed',
    role: 'Product Lead',
    company: 'TK Gaming Online',
    projectTag: 'Multiplayer • Socket.io',
  },
  {
    index: '04',
    quote:
      'The multi-session laser package tracker and therapist calendar transformed how our clinic schedules clients. Our staff adopted the portal immediately because the interface is fast and intuitive.',
    author: 'Nadia Rahman',
    role: 'Operations Head',
    company: 'Aura Parlor & Laser Center',
    projectTag: 'Clinic SaaS • JWT Portal',
  },
  {
    index: '05',
    quote:
      'Clean code, zero bloat, and sharp attention to Core Web Vitals. Our slide-over cart drawer and automated order tracking cut support tickets in half during high-volume product drops.',
    author: 'Farhan Kabir',
    role: 'Co-Founder',
    company: 'Unicdropex',
    projectTag: 'Dropshipping • High Conversion',
  },
  {
    index: '06',
    quote:
      'Rare combination of backend engineering discipline and Three.js / GSAP motion craft. He takes ownership of the entire stack—from MongoDB indexing to 60fps frontend animations.',
    author: 'Daniel Mercer',
    role: 'Technical Advisor',
    company: 'Northbridge Digital',
    projectTag: 'Full-Stack & 3D Web',
  },
];

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = next, -1 = prev
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const stageRef = useRef(null);
  const slideContentRef = useRef(null);

  const current = TESTIMONIALS[activeIdx];

  const goPrev = () => {
    setDirection(-1);
    setActiveIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const goNext = () => {
    setDirection(1);
    setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  // Smooth auto-play slider every 4.5s
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  // Safe GSAP Scroll-In-View entrance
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
            delay: 0.1,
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

  // Horizontal GSAP slide-in transition when activeIdx changes
  useEffect(() => {
    const content = slideContentRef.current;
    if (!content) return;

    gsap.fromTo(
      content,
      { opacity: 0, x: direction * 48 },
      {
        opacity: 1,
        x: 0,
        duration: 0.65,
        ease: 'power3.out',
        overwrite: 'auto',
      }
    );
  }, [activeIdx, direction]);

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
              'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(124, 58, 237, 0.12) 0%, rgba(6, 5, 12, 0) 72%)',
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Centered Editorial Header */}
        <div ref={headerRef} className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.9)]" />
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-violet-300">
              07. Client Feedback
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
            Trusted by Founders &amp;{' '}
            <span className="text-lavender-glow">Product Teams</span>
          </h2>
        </div>

        {/* Single Centered Auto-Playing Slider Card */}
        <div
          ref={stageRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative rounded-3xl bg-[#0e0d1a]/95 ring-1 ring-white/[0.08] p-8 sm:p-12 lg:p-16 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)] overflow-hidden"
        >
          <div ref={slideContentRef}>
            <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/[0.07]">
              <Quote className="h-6 w-6 text-violet-400" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-purple-200/80">
                {current.projectTag}
              </span>
            </div>

            <blockquote className="mt-8 sm:mt-10 text-lg sm:text-2xl lg:text-[28px] font-medium leading-[1.48] tracking-tight text-white">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="mt-10 pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  {current.author}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                  {current.role} —{' '}
                  <span className="text-purple-300">{current.company}</span>
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous testimonial"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.04] ring-1 ring-white/[0.1] text-slate-200 transition-all hover:bg-violet-600 hover:ring-violet-500 hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next testimonial"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.04] ring-1 ring-white/[0.1] text-slate-200 transition-all hover:bg-violet-600 hover:ring-violet-500 hover:text-white cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
