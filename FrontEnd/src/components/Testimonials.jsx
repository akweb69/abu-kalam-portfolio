import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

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
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const grid = gridRef.current;
    if (!section || !header || !grid) return;

    const ctx = gsap.context(() => {
      gsap.from(header.children, {
        opacity: 0,
        y: 20,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: header,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      });

      gsap.from(grid.children, {
        opacity: 0,
        y: 26,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: grid,
          start: 'top 86%',
          toggleActions: 'play none none none',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#06050c] overflow-x-clip"
    >
      {/* Subtle Cosmic Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 50% at 75% 40%, rgba(124, 58, 237, 0.13) 0%, rgba(6, 5, 12, 0) 70%), radial-gradient(ellipse 60% 45% at 20% 80%, rgba(76, 29, 149, 0.11) 0%, rgba(6, 5, 12, 0) 70%)',
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-[1640px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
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

          <p className="text-sm sm:text-base text-slate-300/85 max-w-xl leading-relaxed">
            Direct feedback from founders, directors, and engineering leads across e-commerce, SaaS, and real-time web platforms.
          </p>
        </div>

        {/* 3-Column Editorial Testimonials Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-7"
        >
          {TESTIMONIALS.map((item) => (
            <article
              key={item.index}
              className="group relative rounded-2xl bg-[#100f1c]/95 ring-1 ring-white/[0.06] hover:ring-purple-400/30 p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <Quote className="h-5 w-5 text-violet-400/80" />
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-purple-200/75 bg-white/[0.04] px-2.5 py-1 rounded-md">
                    {item.projectTag}
                  </span>
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-200/95">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-5 border-t border-white/[0.07] flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-white tracking-tight">
                    {item.author}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {item.role} — <span className="text-purple-300/90">{item.company}</span>
                  </p>
                </div>

                <span className="font-mono text-xs text-slate-600 group-hover:text-violet-400 transition-colors">
                  {item.index}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
