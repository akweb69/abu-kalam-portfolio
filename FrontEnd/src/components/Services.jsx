import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ShoppingBag,
  Layers,
  Sparkles,
  Server,
  ArrowUpRight,
  Check,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    index: '01',
    title: 'Custom E-Commerce & Checkout Systems',
    subtitle: 'Conversion-Engineered Storefronts',
    timeline: '2 – 4 Weeks',
    icon: ShoppingBag,
    description:
      'High-speed MERN e-commerce platforms built for maximum conversion—featuring one-page checkouts, courier API automation, and server-side conversion tracking.',
    deliverables: [
      'One-page checkout & dynamic cart drawer',
      'Steadfast, Pathao, RedX & Stripe integrations',
      'Facebook Pixel + CAPI server-side deduplication',
      'Inventory, order & role-based admin dashboard',
    ],
  },
  {
    index: '02',
    title: 'Full-Stack SaaS & Admin Platforms',
    subtitle: 'Scalable Multi-Tenant Web Apps',
    timeline: '3 – 6 Weeks',
    icon: Layers,
    description:
      'End-to-end SaaS products and enterprise dashboards engineered with clean REST/GraphQL APIs, JWT authentication, and native MongoDB Atlas pipelines.',
    deliverables: [
      'Role-based access control & JWT/OAuth security',
      'Real-time analytics, reporting & CSV/PDF exports',
      'Automated billing, webhooks & email workflows',
      'Clean modular React + Node.js architecture',
    ],
  },
  {
    index: '03',
    title: 'Interactive 3D & GSAP Motion Web',
    subtitle: 'Signature Brand Experiences',
    timeline: '1 – 3 Weeks',
    icon: Sparkles,
    description:
      'Memorable product launches and agency-grade websites combining Three.js WebGL scenes, custom GLSL shaders, and 60fps GSAP ScrollTrigger choreography.',
    deliverables: [
      'Custom Three.js 3D scenes & interactive models',
      'GLSL shader backgrounds & physics micro-motion',
      'GSAP ScrollTrigger & Lenis smooth-scroll syncing',
      'Core Web Vitals & mobile GPU optimization',
    ],
  },
  {
    index: '04',
    title: 'Real-Time APIs, Sockets & Cloud Scale',
    subtitle: 'Low-Latency Backend Architecture',
    timeline: '1 – 3 Weeks',
    icon: Server,
    description:
      'High-throughput backend systems with Socket.io real-time state sync, Redis caching, database indexing, and zero-downtime cloud deployment.',
    deliverables: [
      'Socket.io live rooms, notifications & chat',
      'MongoDB Atlas indexing & query optimization',
      'Dockerized CI/CD pipelines & cloud hosting',
      '99.9% uptime monitoring & API rate limiting',
    ],
  },
];

export default function Services() {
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
        y: 28,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: grid,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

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
      className="relative py-24 sm:py-32 bg-[#06050c] overflow-x-clip"
    >
      {/* Subtle Cosmic-Violet Radial Atmosphere */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 50% at 25% 35%, rgba(109, 40, 217, 0.14) 0%, rgba(6, 5, 12, 0) 70%), radial-gradient(ellipse 65% 45% at 80% 75%, rgba(147, 51, 234, 0.1) 0%, rgba(6, 5, 12, 0) 70%)',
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
                06. Services &amp; Capabilities
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-[50px] font-extrabold tracking-tight text-white leading-[1.08]">
              Engineering Solutions{' '}
              <span className="text-lavender-glow">Built to Ship</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-300/85 max-w-xl leading-relaxed">
            From high-converting e-commerce storefronts to custom SaaS architectures and WebGL experiences—every build is engineered for speed, reliability, and measurable growth.
          </p>
        </div>

        {/* 2x2 Architectural Capabilities Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.index}
                className="group relative rounded-3xl p-[1.5px] bg-white/[0.06] hover:animated-project-border transition-all duration-300 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85)]"
              >
                <div className="relative h-full rounded-[22.5px] bg-[#100f1c] p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                  <div>
                    {/* Top Meta Row */}
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300 ring-1 ring-violet-400/25 group-hover:bg-violet-600 group-hover:text-white transition-colors duration-300">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-300/85">
                            {service.index} • {service.subtitle}
                          </span>
                        </div>
                      </div>

                      <span className="font-mono text-[11px] text-slate-400 bg-white/[0.04] px-3 py-1 rounded-full">
                        {service.timeline}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="mt-6 text-xl sm:text-2xl font-extrabold tracking-tight text-white leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300/85">
                      {service.description}
                    </p>

                    {/* Deliverables */}
                    <ul className="mt-6 space-y-2.5 border-l-2 border-purple-500/35 pl-4">
                      {service.deliverables.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom CTA */}
                  <div className="pt-5 border-t border-white/[0.07] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={scrollToContact}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-violet-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <span>Discuss This Service</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                      Production Ready
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
