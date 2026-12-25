import React, { useState, useEffect, useRef } from 'react';
import { fetchSkills } from '../services/api';
import {
  Code,
  Layers,
  Database,
  Cpu,
  Flame,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const sectionRef = useRef(null);

  useEffect(() => {
    fetchSkills().then((data) => {
      setSkills(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!loading && skills.length > 0) {
      const ctx = gsap.context(() => {
        gsap.from('.skill-bar-fill', {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
          width: '0%',
          duration: 1.2,
          ease: 'power3.out',
          stagger: 0.05,
        });
      }, sectionRef);

      return () => ctx.revert();
    }
  }, [loading, skills, activeCategory]);

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools'];

  const filtered = activeCategory === 'All'
    ? skills
    : skills.filter((s) => s.category?.toLowerCase() === activeCategory.toLowerCase());

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 sm:py-32 relative border-t border-white/5"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-indigo-400 uppercase tracking-widest mb-3">
              <span className="w-2 h-2 rounded-full bg-indigo-500" />
              <span>03 / Core Competencies</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Tech Stack & <span className="gradient-accent">Tooling</span>
            </h2>
          </div>

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/30'
                    : 'glass-panel text-slate-300 hover:text-white hover:border-indigo-500/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Cards Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-8 h-8 rounded-full border-2 border-indigo-500/30 border-t-indigo-500 animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((skill) => (
              <div
                key={skill._id || skill.name}
                className="p-6 rounded-2xl glass-panel glass-panel-hover flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-md bg-white/5 text-indigo-400 border border-white/5">
                      {skill.category || 'Core'}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-300">
                      {skill.proficiency || 85}%
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {skill.name}
                  </h3>
                </div>

                {/* Progress bar container */}
                <div className="mt-6 pt-4 border-t border-white/5">
                  <div className="w-full h-1.5 rounded-full bg-slate-800/80 overflow-hidden">
                    <div
                      className="skill-bar-fill h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400"
                      style={{ width: `${skill.proficiency || 85}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
