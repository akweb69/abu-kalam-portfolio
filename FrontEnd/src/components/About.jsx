import React, { useEffect, useRef } from 'react';
import {
  Code,
  Terminal,
  Zap,
  ShieldCheck,
  Cpu,
  Layers,
  Database,
  CheckCircle2,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const coreStrengths = [
    {
      title: 'Full-Stack MERN Architecture',
      desc: 'Expertise in architecting scalable, decoupled web apps connecting Vite React frontends to robust Express REST APIs.',
      icon: Layers,
    },
    {
      title: 'Native MongoDB Optimization',
      desc: 'Direct MongoClient connection pooling, bypassing heavy ODM layers to achieve maximum query speeds and minimal latency.',
      icon: Database,
    },
    {
      title: 'Immersive 3D & GSAP Motion',
      desc: 'Crafting responsive Three.js 3D environments and precision GSAP ScrollTrigger timelines while maintaining pristine 60 FPS.',
      icon: Cpu,
    },
    {
      title: 'Performance & Production Quality',
      desc: 'Obsession with Core Web Vitals, accessible semantic HTML, responsive breakpoints, and strict type safety.',
      icon: ShieldCheck,
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 sm:py-32 relative border-t border-white/5"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-indigo-400 uppercase tracking-widest mb-3">
              <span className="w-2 h-2 rounded-full bg-indigo-500" />
              <span>01 / Executive Profile</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Engineering with <span className="gradient-accent">Speed & Precision</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-400 max-w-md leading-relaxed">
            Bridging cutting-edge frontend interactions with reliable, high-throughput backend infrastructure.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Column: Interactive Terminal Preview (5 cols on lg) */}
          <div className="about-card lg:col-span-5 rounded-3xl glass-panel border border-white/10 p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            {/* Ambient terminal glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[90px] pointer-events-none" />

            {/* Window bar */}
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/10 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                  <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                  <span>developer@mern-studio:~</span>
                </div>
              </div>

              {/* Code Snippet Box */}
              <div className="space-y-3 font-mono text-xs sm:text-[13px] leading-relaxed">
                <div className="text-slate-500">// Modern Software Engineering Philosophy</div>
                <div className="text-indigo-300">
                  <span className="text-purple-400">const</span> developer = &#123;
                </div>
                <div className="pl-4 text-slate-300">
                  name: <span className="text-emerald-400">'Senior Full-Stack Engineer'</span>,
                </div>
                <div className="pl-4 text-slate-300">
                  stack: [<span className="text-cyan-400">'React'</span>, <span className="text-cyan-400">'Vite'</span>, <span className="text-cyan-400">'Tailwind'</span>, <span className="text-cyan-400">'Three.js'</span>],
                </div>
                <div className="pl-4 text-slate-300">
                  backend: [<span className="text-amber-400">'Node.js'</span>, <span className="text-amber-400">'Express'</span>, <span className="text-emerald-400">'MongoDB Native'</span>],
                </div>
                <div className="pl-4 text-slate-300">
                  architecture: <span className="text-purple-400">'Decoupled Monorepo & Microservices'</span>,
                </div>
                <div className="pl-4 text-slate-300">
                  motionEngine: <span className="text-cyan-400">'GSAP ScrollTrigger + WebGL'</span>,
                </div>
                <div className="pl-4 text-slate-300">
                  mission: <span className="text-indigo-400">() =&gt; 'Deliver 100% Client Value'</span>
                </div>
                <div className="text-indigo-300">&#125;;</div>
              </div>
            </div>

            {/* Quick Terminal Live Status */}
            <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                MongoDB Pool: Active
              </span>
              <span className="text-slate-400">HMR: 0.12ms</span>
            </div>
          </div>

          {/* Right Column: Strengths Grid (7 cols on lg) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {coreStrengths.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="about-card p-6 sm:p-7 rounded-3xl glass-panel glass-panel-hover flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-5 group-hover:scale-110 group-hover:bg-indigo-500/20 transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-1.5 text-xs font-mono text-indigo-400 group-hover:translate-x-1 transition-transform">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified Production Standard</span>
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
