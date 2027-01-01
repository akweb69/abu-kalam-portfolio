import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import IntroSplash from './components/IntroSplash';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import CreativeProcess from './components/CreativeProcess';
import ShowcaseSection from './components/ShowcaseSection';
import Projects from './components/Projects';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import CelebrationCursor from './components/CelebrationCursor';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#06050c] text-slate-100 bg-film-grain selection:bg-purple-500 selection:text-white antialiased overflow-x-clip">
      {/* Global Celebration Confetti Cursor Trail & Click Burst */}
      <CelebrationCursor />

      {/* Full-Screen 3D GSAP Intro Sequence (~6.5s, auto-transitions to Hero) */}
      {showIntro && <IntroSplash onComplete={() => setShowIntro(false)} />}

      {/* Minimal Cinematic Navigation */}
      <Navbar />

      {/* Seamless Portfolio Experience */}
      <main>
        {/* Unified Continuous Cosmic-Violet Backdrop for Hero + AboutMe (Zero Seam) */}
        <div className="relative bg-[#06050c] overflow-x-clip">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 80% 45% at 72% 20%, rgba(126, 34, 206, 0.24) 0%, rgba(76, 29, 149, 0.14) 36%, rgba(6, 5, 12, 0) 76%), radial-gradient(ellipse 75% 45% at 62% 72%, rgba(126, 34, 206, 0.20) 0%, rgba(76, 29, 149, 0.11) 40%, rgba(6, 5, 12, 0) 76%)',
              }}
            />
            <div className="absolute top-[6%] right-[14%] w-[480px] h-[480px] rounded-full bg-purple-600/18 blur-[140px]" />
            <div className="absolute top-[42%] left-[10%] w-[560px] h-[420px] rounded-full bg-indigo-700/14 blur-[150px]" />
            <div className="absolute bottom-[10%] right-[16%] w-[460px] h-[460px] rounded-full bg-purple-600/14 blur-[140px]" />
          </div>

          {/* 01. Full-Screen 100vh Hero + 3D Hanging ID Card */}
          <Hero />

          {/* 02. About Me — Seamless 100vh Continuation */}
          <AboutMe />
        </div>

        {/* 03. Engineering Workflow — 5-Step Serpentine Journey */}
        <CreativeProcess />

        {/* 04. Technology Ecosystem — Serpentine Circular Pipeline */}
        <ShowcaseSection />

        {/* 05. Selected Works — Projects Showcase */}
        <Projects />

        {/* 06. Services & Capabilities */}
        <Services />

        {/* 07. Client Feedback & Testimonials */}
        <Testimonials />
      </main>

      {/* 05. Footer — "Have an idea worth bringing to life?" */}
      <Footer />
    </div>
  );
}
