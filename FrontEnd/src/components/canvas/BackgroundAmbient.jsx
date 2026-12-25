import React from 'react';

export default function BackgroundAmbient() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden" aria-hidden="true">
      {/* Top Hero radial glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-indigo-600/20 via-purple-600/10 to-transparent blur-[140px] rounded-full" />

      {/* Side Ambient Accent Orbs */}
      <div className="absolute top-[25%] -left-48 w-[600px] h-[600px] bg-cyan-500/10 blur-[160px] rounded-full" />
      <div className="absolute top-[50%] -right-48 w-[700px] h-[700px] bg-indigo-600/10 blur-[180px] rounded-full" />
      <div className="absolute bottom-[10%] left-1/4 w-[600px] h-[600px] bg-purple-600/10 blur-[160px] rounded-full" />

      {/* Subtle fine grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(to right, #ffffff 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />
    </div>
  );
}
