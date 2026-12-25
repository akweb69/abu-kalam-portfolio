import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import logoImg from '../assets/abu-kalam-nav-logo.webp';
import idPhoto from '../assets/abu-kalam-id.jpg';

export default function IntroSplash({ onComplete }) {
  const overlayRef = useRef(null);
  const loaderRef = useRef(null);
  const progressBarRef = useRef(null);
  const tlRef = useRef(null);
  const [isReady, setIsReady] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const handleSkip = () => {
    if (dismissed) return;
    setDismissed(true);
    if (tlRef.current) {
      tlRef.current.kill();
    }
    gsap.to(overlayRef.current, {
      opacity: 0,
      scale: 1.03,
      duration: 0.45,
      ease: 'power2.inOut',
      onComplete: () => onComplete?.(),
    });
  };

  // Phase 1: Minimal Professional Preloader — waits for fonts, images & paint readiness
  // so that NO intro scene or transition is ever clipped or dropped on cold load.
  useEffect(() => {
    let cancelled = false;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const preloadImage = (src) =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          if (img.decode) {
            img.decode().catch(() => {}).finally(resolve);
          } else {
            resolve();
          }
        };
        img.onerror = resolve;
        img.src = src;
      });

    const minDelay = new Promise((resolve) => setTimeout(resolve, 750));
    const fontsReady = document.fonts?.ready || Promise.resolve();

    Promise.all([
      minDelay,
      fontsReady,
      preloadImage(logoImg),
      preloadImage(idPhoto),
    ]).then(() => {
      if (cancelled) return;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (!cancelled) setIsReady(true);
        });
      });
    });

    return () => {
      cancelled = true;
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Phase 2: 10-Scene GSAP Motion Graphics Timeline (starts only after preloader is ready)
  useEffect(() => {
    if (!isReady) return;
    const overlay = overlayRef.current;
    if (!overlay) return;

    const ctx = gsap.context(() => {
      // Fade out minimal preloader smoothly before Scene 01
      if (loaderRef.current) {
        gsap.to(loaderRef.current, {
          autoAlpha: 0,
          scale: 0.94,
          duration: 0.35,
          ease: 'power2.inOut',
        });
      }

      // Continuous subtle background motion graphics rings
      gsap.to('.mg-orbit-slow', {
        rotation: 360,
        duration: 28,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      });
      gsap.to('.mg-orbit-rev', {
        rotation: -360,
        duration: 20,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      });

      const tl = gsap.timeline({
        delay: 0.25,
        onComplete: () => {
          setDismissed(true);
          onComplete?.();
        },
      });
      tlRef.current = tl;

      // Global subtle hairline progress bar (~11.4s)
      tl.to(progressBarRef.current, { scaleX: 1, duration: 11.1, ease: 'none' }, 0);

      // Helper for smooth scene transitions
      const addScene = (selector, start, duration, enterVars, exitVars) => {
        tl.fromTo(
          selector,
          { autoAlpha: 0, ...enterVars.from },
          { autoAlpha: 1, ...enterVars.to, duration: 0.55, ease: 'expo.out' },
          start
        );
        tl.to(
          selector,
          { autoAlpha: 0, ...exitVars, duration: 0.42, ease: 'power3.in' },
          start + duration - 0.42
        );
      };

      // 01. Brand Logo Reveal (0.0s - 1.15s)
      addScene(
        '.mg-s1',
        0.05,
        1.1,
        { from: { scale: 0.86, filter: 'blur(10px)' }, to: { scale: 1, filter: 'blur(0px)' } },
        { scale: 1.08, filter: 'blur(8px)' }
      );

      // 02. Portrait Circular Aperture + Dhaka (1.15s - 2.35s)
      addScene(
        '.mg-s2',
        1.15,
        1.2,
        { from: { scale: 0.82, rotateY: -22 }, to: { scale: 1, rotateY: 0 } },
        { scale: 1.08, rotateY: 18 }
      );

      // 03. 3D Kinetic Name: ABU KALAM (2.35s - 3.55s)
      tl.set('.mg-s3', { autoAlpha: 1 }, 2.35);
      tl.fromTo(
        '.mg-name-char',
        { y: 38, z: -50, rotateX: -85, opacity: 0 },
        {
          y: 0,
          z: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.032,
          ease: 'back.out(1.4)',
          transformOrigin: '50% 50% -20px',
        },
        2.35
      ).to(
        '.mg-s3',
        { autoAlpha: 0, y: -26, rotateX: 25, duration: 0.42, ease: 'power3.in' },
        3.15
      );

      // 04. Primary Designation: Full-Stack Architect (3.55s - 4.75s)
      addScene(
        '.mg-s4',
        3.55,
        1.2,
        { from: { y: 32, rotateX: -35 }, to: { y: 0, rotateX: 0 } },
        { y: -28, rotateX: 30 }
      );

      // 05. 105+ Production Websites Statement (4.75s - 5.95s)
      addScene(
        '.mg-s5',
        4.75,
        1.2,
        { from: { scale: 0.88, y: 20 }, to: { scale: 1, y: 0 } },
        { scale: 1.06, y: -20 }
      );

      // 06. Opposing Kinetic Split: Commerce & SaaS (5.95s - 7.1s)
      tl.set('.mg-s6', { autoAlpha: 1 }, 5.95);
      tl.fromTo(
        '.mg-split-left',
        { x: -70, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.55, ease: 'expo.out' },
        5.95
      )
        .fromTo(
          '.mg-split-right',
          { x: 70, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.55, ease: 'expo.out' },
          5.95
        )
        .to('.mg-s6', { autoAlpha: 0, y: -22, duration: 0.4, ease: 'power3.in' }, 6.7);

      // 07. Signature 3D & Motion Spotlight (7.1s - 8.25s)
      addScene(
        '.mg-s7',
        7.1,
        1.15,
        { from: { scale: 0.86, rotateX: 30 }, to: { scale: 1, rotateX: 0 } },
        { scale: 1.08, rotateX: -25 }
      );

      // 08. Architecture & Speed Stack (8.25s - 9.35s)
      addScene(
        '.mg-s8',
        8.25,
        1.1,
        { from: { y: 26, filter: 'blur(8px)' }, to: { y: 0, filter: 'blur(0px)' } },
        { y: -24, filter: 'blur(8px)' }
      );

      // 09. Direct Contact Coordinates (9.35s - 10.65s)
      addScene(
        '.mg-s9',
        9.35,
        1.3,
        { from: { y: 24, rotateX: -25 }, to: { y: 0, rotateX: 0 } },
        { y: -22, opacity: 0 }
      );

      // 10. Finale & Smooth Portal Transition to Hero (10.65s - 11.75s)
      tl.fromTo(
        '.mg-s10',
        { autoAlpha: 0, scale: 0.9 },
        { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'expo.out' },
        10.65
      ).to(
        overlay,
        {
          opacity: 0,
          scale: 1.05,
          duration: 0.65,
          ease: 'power3.inOut',
        },
        11.2
      );
    }, overlayRef);

    return () => {
      ctx.revert();
    };
  }, [isReady, onComplete]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] w-screen h-screen overflow-hidden bg-[#05040b] flex flex-col items-center justify-center px-6 select-none"
      style={{ perspective: '1200px' }}
    >
      {/* Continuous Motion Graphics Geometric Backdrop */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(126, 34, 206, 0.18) 0%, rgba(6, 5, 12, 0.98) 68%)',
          }}
        />
        <svg
          viewBox="0 0 600 600"
          className="mg-orbit-slow w-[540px] sm:w-[700px] h-auto opacity-20"
          aria-hidden="true"
        >
          <circle
            cx="300"
            cy="300"
            r="260"
            fill="none"
            stroke="url(#mgRing1)"
            strokeWidth="0.8"
            strokeDasharray="6 10"
          />
          <circle
            cx="300"
            cy="300"
            r="195"
            fill="none"
            stroke="rgba(226,194,117,0.35)"
            strokeWidth="0.6"
          />
          <defs>
            <linearGradient id="mgRing1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#f472b6" />
            </linearGradient>
          </defs>
        </svg>

        <svg
          viewBox="0 0 600 600"
          className="mg-orbit-rev absolute w-[420px] sm:w-[520px] h-auto opacity-15"
          aria-hidden="true"
        >
          <polygon
            points="300,30 534,165 534,435 300,570 66,435 66,165"
            fill="none"
            stroke="#c084fc"
            strokeWidth="0.7"
          />
        </svg>
      </div>

      {/* Minimal Top-Right Skip Control (No counter clutter) */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute top-6 right-6 sm:top-8 sm:right-12 z-30 text-[11px] font-mono tracking-[0.26em] uppercase text-white/55 hover:text-white transition-colors"
      >
        Skip Intro →
      </button>

      {/* Minimal Professional Preloader (Shown until assets & fonts are 100% ready) */}
      <div
        ref={loaderRef}
        className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 pointer-events-none"
      >
        <div className="relative w-11 h-11 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-purple-400/20" />
          <div className="w-11 h-11 rounded-full border border-transparent border-t-purple-300 border-r-[#e2c275] animate-spin" />
          <div className="w-1.5 h-1.5 rounded-full bg-purple-300 animate-pulse" />
        </div>
        <span className="text-[10px] font-mono tracking-[0.36em] uppercase text-purple-200/70">
          Loading Experience
        </span>
      </div>

      {/* Center 10-Scene Motion Graphics Stage */}
      <div
        className="relative z-20 w-full max-w-4xl h-[320px] flex items-center justify-center text-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* 01. Brand Logo Reveal */}
        <div className="mg-s1 invisible absolute inset-0 flex flex-col items-center justify-center">
          <img
            src={logoImg}
            alt="Abu Kalam"
            className="h-16 sm:h-20 w-auto object-contain drop-shadow-[0_0_30px_rgba(212,175,55,0.28)]"
          />
        </div>

        {/* 02. Circular Portrait Aperture + Location */}
        <div className="mg-s2 invisible absolute inset-0 flex flex-col items-center justify-center gap-4">
          <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full p-[3px] bg-gradient-to-tr from-[#e2c275] via-[#c084fc] to-[#f472b6] shadow-[0_0_50px_rgba(192,132,252,0.4)]">
            <img
              src={idPhoto}
              alt="Abu Kalam"
              className="w-full h-full rounded-full object-cover object-top"
            />
          </div>
          <p className="text-xs font-mono tracking-[0.34em] uppercase text-purple-200/80">
            Dhaka, Bangladesh
          </p>
        </div>

        {/* 03. 3D Kinetic Name */}
        <div
          className="mg-s3 invisible absolute inset-0 flex flex-col items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <h1 className="text-5xl sm:text-7xl lg:text-[86px] font-bold tracking-[0.08em] uppercase flex flex-wrap justify-center">
            {'ABU KALAM'.split('').map((ch, idx) => (
              <span
                key={idx}
                className="mg-name-char inline-block text-lavender-glow leading-[1.25] py-1 will-change-transform"
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </h1>
        </div>

        {/* 04. Primary Designation */}
        <div className="mg-s4 invisible absolute inset-0 flex flex-col items-center justify-center gap-3">
          <p className="text-[11px] font-mono tracking-[0.34em] uppercase text-purple-300/75">
            SOFTWARE ENGINEER
          </p>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white">
            Full-Stack Architect
          </h2>
          <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-purple-400 to-transparent mt-1" />
        </div>

        {/* 05. 105+ Production Websites Statement */}
        <div className="mg-s5 invisible absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-6xl sm:text-8xl font-bold text-lavender-glow leading-none">
            105+
          </span>
          <p className="mt-3 text-xs sm:text-sm font-mono tracking-[0.32em] uppercase text-slate-300/80">
            Production Websites &amp; Systems
          </p>
        </div>

        {/* 06. Opposing Kinetic Split: Commerce & SaaS */}
        <div className="mg-s6 invisible absolute inset-0 flex flex-col items-center justify-center gap-3">
          <div className="mg-split-left text-2xl sm:text-4xl lg:text-5xl font-semibold text-white">
            E-Commerce &amp; Dropshipping
          </div>
          <div className="mg-split-right text-2xl sm:text-4xl lg:text-5xl font-bold text-lavender-glow leading-[1.3]">
            SaaS • LMS • Inventory ERP
          </div>
        </div>

        {/* 07. Signature 3D & Motion */}
        <div className="mg-s7 invisible absolute inset-0 flex flex-col items-center justify-center gap-3">
          <span className="text-[11px] font-mono tracking-[0.34em] uppercase text-[#e2c275]">
            SIGNATURE CRAFT
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white">
            Three.js 3D <span className="text-lavender-glow">&amp; GSAP Motion</span>
          </h2>
        </div>

        {/* 08. Architecture & Speed */}
        <div className="mg-s8 invisible absolute inset-0 flex flex-col items-center justify-center gap-3">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-semibold text-white">
            MERN Stack • MongoDB Atlas
          </h2>
          <p className="text-xs sm:text-sm font-mono tracking-[0.28em] uppercase text-emerald-300/90">
            Sub-Second Speed • 99+ Core Web Vitals
          </p>
        </div>

        {/* 09. Direct Contact Coordinates */}
        <div className="mg-s9 invisible absolute inset-0 flex flex-col items-center justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-0 sm:divide-x sm:divide-white/15 w-full max-w-2xl">
            <div className="sm:px-6 flex flex-col items-center gap-1">
              <span className="text-[10px] font-mono tracking-[0.28em] uppercase text-purple-300/70">
                Phone / WhatsApp
              </span>
              <span className="text-sm sm:text-base font-mono text-white">01768037870</span>
            </div>
            <div className="sm:px-6 flex flex-col items-center gap-1">
              <span className="text-[10px] font-mono tracking-[0.28em] uppercase text-purple-300/70">
                Email
              </span>
              <span className="text-sm sm:text-base font-mono text-white">
                akwebdev69@gmail.com
              </span>
            </div>
            <div className="sm:px-6 flex flex-col items-center gap-1">
              <span className="text-[10px] font-mono tracking-[0.28em] uppercase text-purple-300/70">
                GitHub
              </span>
              <span className="text-sm sm:text-base font-mono text-white">
                github.com/akweb69
              </span>
            </div>
          </div>
        </div>

        {/* 10. Finale Portal */}
        <div className="mg-s10 invisible absolute inset-0 flex flex-col items-center justify-center gap-2">
          <p className="text-[11px] font-mono tracking-[0.36em] uppercase text-purple-300/80">
            WELCOME TO
          </p>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-lavender-glow leading-[1.3]">
            Abu Kalam Studio
          </h2>
        </div>
      </div>

      {/* Bottom Hairline Progress */}
      <div className="absolute bottom-9 left-1/2 -translate-x-1/2 w-56 sm:w-72">
        <div className="h-[1.5px] w-full bg-white/10 overflow-hidden rounded-full">
          <div
            ref={progressBarRef}
            className="h-full w-full bg-gradient-to-r from-[#e2c275] via-purple-400 to-pink-400 origin-left scale-x-0"
          />
        </div>
      </div>
    </div>
  );
}
