import React from 'react';

export default function AboutMe() {
  return (
    <section
      id="about"
      aria-label="About Me"
      className="relative w-screen h-screen overflow-hidden bg-[#06050c]"
    >
      {/* Seamless Gradient Continuing from Hero Section */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, #06050c 0%, #0c0719 32%, #130a26 65%, #06050c 100%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 68% 45%, rgba(126, 34, 206, 0.22) 0%, rgba(76, 29, 149, 0.12) 40%, rgba(6, 5, 12, 0) 76%)',
        }}
      />
      <div className="absolute top-[15%] right-[14%] w-[460px] h-[460px] rounded-full bg-purple-600/14 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[12%] w-[500px] h-[320px] rounded-full bg-indigo-700/12 blur-[140px] pointer-events-none" />
    </section>
  );
}
