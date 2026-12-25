import React, { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CreativeProcess from './components/CreativeProcess';
import Projects from './components/Projects';
import Experiments from './components/Experiments';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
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
    <div className="relative min-h-screen bg-[#06050c] text-slate-100 bg-film-grain selection:bg-purple-500 selection:text-white antialiased overflow-x-hidden">
      {/* Minimal Cinematic Navigation */}
      <Navbar />

      {/* 5-Scene Seamless Portfolio Experience */}
      <main>
        {/* 01. Full-Screen 100vh Hero + 260px Cursor-Following Reveal */}
        <Hero />

        {/* 02. Creative Process — 5-Step Vertical Journey */}
        <CreativeProcess />

        {/* 03. Selected Works — "Things I've Brought to Life" */}
        <Projects />

        {/* 04. Experiments — "AI / 3D / Motion / Web" */}
        <Experiments />
      </main>

      {/* 05. Footer — "Have an idea worth bringing to life?" */}
      <Footer />
    </div>
  );
}
