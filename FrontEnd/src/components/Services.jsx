import React, { useEffect, useRef } from 'react';
import {
  Layers,
  Sparkles,
  Database,
  Cloud,
  ArrowRight,
  Code2,
  Cpu,
  MonitorCheck,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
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

  const services = [
    {
      num: '01',
      title: 'Full-Stack MERN Development',
      description:
        'End-to-end full stack web platforms crafted with Vite, React 18, Node.js, Express, and MongoDB. Secure, high-concurrency architecture tailored to business workflows.',
      tags: ['React 18', 'Node.js', 'Express', 'REST API', 'Auth'],
      icon: Layers,
      color: 'from-blue-500/20 to-indigo-500/20 border-indigo-500/30 text-indigo-400',
    },
    {
      num: '02',
      title: '3D Web & GSAP Motion Design',
      description:
        'Transform static websites into captivating digital journeys with Three.js WebGL scenes, camera tracks, and micro-interactions powered by GSAP ScrollTrigger.',
      tags: ['Three.js', 'GSAP', 'Lenis Scroll', 'Shaders', 'WebGL'],
      icon: Sparkles,
      color: 'from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-400',
    },
    {
      num: '03',
      title: 'Native MongoDB Optimization',
      description:
        'Direct connection pooling, schema indexing, and aggregation pipelines using the official MongoDB native driver for lowest possible latency and resource cost.',
      tags: ['MongoClient', 'Connection Pool', 'Indexing', 'Aggregations'],
      icon: Database,
      color: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400',
    },
    {
      num: '04',
      title: 'Responsive UI/UX & Tailwind Systems',
      description:
        'Pixel-perfect interfaces optimized across all viewport dimensions (mobile to 1600px+ ultrawide), ensuring pristine accessibility and performance scores.',
      tags: ['Tailwind CSS', 'Mobile First', 'WCAG a11y', 'Design Systems'],
      icon: MonitorCheck,
      color: 'from-cyan-500/20 to-blue-500/20 border-cyan-500/30 text-cyan-400',
    },
  ];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-24 sm:py-32 relative border-t border-white/5 bg-[#07080e]/40"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-indigo-400 uppercase tracking-widest mb-3">
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
            <span>02 / Capabilities & Solutions</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Comprehensive <span className="gradient-accent">Services</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed">
            Delivering production-tested software engineering across the entire digital stack.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <div
                key={idx}
                className="service-card p-8 sm:p-10 rounded-3xl glass-panel glass-panel-hover flex flex-col justify-between group relative overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-2xl font-extrabold font-mono text-slate-400 group-hover:text-indigo-400 transition-colors">
                      {srv.num}
                    </span>
                    <div className={`p-3 rounded-2xl bg-gradient-to-br ${srv.color} border`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 group-hover:text-indigo-300 transition-colors">
                    {srv.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed mb-8">
                    {srv.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 pt-6 border-t border-white/10">
                    {srv.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3 py-1 rounded-lg bg-white/5 text-slate-300 text-xs font-mono border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
