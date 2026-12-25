import React from 'react';
import {
  Code,
  Layers,
  Zap,
  Database,
  Cpu,
  Globe,
  Server,
  Box,
  Flame,
  Cloud,
} from 'lucide-react';

export default function TechTicker() {
  const stack = [
    { name: 'React 18', icon: Code, color: 'text-cyan-400' },
    { name: 'Vite', icon: Zap, color: 'text-amber-400' },
    { name: 'Three.js 3D', icon: Box, color: 'text-indigo-400' },
    { name: 'GSAP Animation', icon: Flame, color: 'text-emerald-400' },
    { name: 'Tailwind CSS', icon: Layers, color: 'text-sky-400' },
    { name: 'MongoDB Native Driver', icon: Database, color: 'text-emerald-500' },
    { name: 'Node.js & Express', icon: Server, color: 'text-lime-400' },
    { name: 'REST & WebSockets', icon: Globe, color: 'text-purple-400' },
    { name: 'TypeScript', icon: Cpu, color: 'text-blue-400' },
    { name: 'Docker & Cloud', icon: Cloud, color: 'text-indigo-300' },
  ];

  const duplicatedStack = [...stack, ...stack];

  return (
    <div className="relative py-10 overflow-hidden border-y border-white/5 bg-slate-950/60 backdrop-blur-md">
      {/* Edge gradient mask for smooth fade in/out */}
      <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-r from-[#050508] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-l from-[#050508] to-transparent z-10 pointer-events-none" />

      <div className="flex w-max animate-ticker">
        {duplicatedStack.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="flex items-center gap-2.5 mx-4 sm:mx-6 px-4 py-2 rounded-xl glass-panel text-slate-300 text-xs sm:text-sm font-medium hover:border-indigo-500/50 hover:text-white transition-all cursor-default group"
            >
              <Icon className={`w-4 h-4 ${item.color} group-hover:scale-110 transition-transform`} />
              <span>{item.name}</span>
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-ticker {
          animation: ticker 30s linear infinite;
        }
        .animate-ticker:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
