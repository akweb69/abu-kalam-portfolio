import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';
import logoImg from '../assets/abu-kalam-nav-logo.webp';
import idPhoto from '../assets/abu-kalam-id.jpg';

gsap.registerPlugin(TextPlugin);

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

  // Phase 1: Minimal Professional Preloader — ensures zero dropped frames or clipped scenes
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

    const minDelay = new Promise((resolve) => setTimeout(resolve, 700));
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

  // Phase 2: 10-Scene High-End GSAP Typing & Motion Graphics Timeline
  useEffect(() => {
    if (!isReady) return;
    const overlay = overlayRef.current;
    if (!overlay) return;

    const ctx = gsap.context(() => {
      if (loaderRef.current) {
        gsap.to(loaderRef.current, {
          autoAlpha: 0,
          scale: 0.94,
          duration: 0.35,
          ease: 'power2.inOut',
        });
      }

      // Continuous subtle ambient motion graphics
      gsap.to('.mg-orbit-slow', {
        rotation: 360,
        duration: 32,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      });
      gsap.to('.mg-orbit-rev', {
        rotation: -360,
        duration: 22,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      });
      gsap.to('.mg-caret', {
        opacity: 0,
        duration: 0.45,
        repeat: -1,
        yoyo: true,
        ease: 'steps(1)',
      });

      const tl = gsap.timeline({
        delay: 0.25,
        onComplete: () => {
          setDismissed(true);
          onComplete?.();
        },
      });
      tlRef.current = tl;

      // Subtle hairline timeline progress (~15.5s for comfortable typing & reading)
      tl.to(progressBarRef.current, { scaleX: 1, duration: 15.0, ease: 'none' }, 0);

      // 01. Brand Signature + Typed Tagline (0.0s - 1.5s)
      tl.set('.mg-s1', { autoAlpha: 1 }, 0.05)
        .fromTo(
          '.mg-s1-logo',
          { clipPath: 'inset(0 100% 0 0)', opacity: 0.2, scale: 0.96 },
          { clipPath: 'inset(0 0% 0 0)', opacity: 1, scale: 1, duration: 0.75, ease: 'expo.out' },
          0.05
        )
        .to(
          '.mg-s1-type',
          { text: { value: 'CRAFTING DIGITAL EXCELLENCE', delimiter: '' }, duration: 0.65, ease: 'none' },
          0.35
        )
        .to('.mg-s1', { autoAlpha: 0, y: -22, duration: 0.38, ease: 'power3.in' }, 1.25);

      // 02. Circular Portrait Iris + Typed Location (1.55s - 3.15s)
      tl.set('.mg-s2', { autoAlpha: 1 }, 1.55)
        .fromTo(
          '.mg-s2-photo',
          { clipPath: 'circle(0% at 50% 50%)', scale: 0.85 },
          { clipPath: 'circle(75% at 50% 50%)', scale: 1, duration: 0.75, ease: 'expo.out' },
          1.55
        )
        .to(
          '.mg-s2-type',
          { text: { value: 'Based in Dhaka, Bangladesh', delimiter: '' }, duration: 0.7, ease: 'none' },
          1.9
        )
        .to('.mg-s2', { autoAlpha: 0, scale: 1.06, duration: 0.38, ease: 'power3.in' }, 2.85);

      // 03. 3D Kinetic Name + Typed Subtitle (3.15s - 4.75s)
      tl.set('.mg-s3', { autoAlpha: 1 }, 3.15)
        .fromTo(
          '.mg-name-char',
          { y: 36, z: -50, rotateX: -85, opacity: 0 },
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
          3.15
        )
        .to(
          '.mg-s3-type',
          { text: { value: 'Software Engineer & Creative Technologist', delimiter: '' }, duration: 0.75, ease: 'none' },
          3.5
        )
        .to('.mg-s3', { autoAlpha: 0, y: -24, rotateX: 22, duration: 0.38, ease: 'power3.in' }, 4.45);

      // 04. Typed Core Designation + Line Draw (4.75s - 6.25s)
      tl.set('.mg-s4', { autoAlpha: 1 }, 4.75)
        .fromTo(
          '.mg-s4-kicker',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' },
          4.75
        )
        .to(
          '.mg-s4-type',
          { text: { value: 'Full-Stack Software Engineer', delimiter: '' }, duration: 0.85, ease: 'none' },
          4.9
        )
        .fromTo(
          '.mg-s4-line',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.6, ease: 'expo.out' },
          5.25
        )
        .to('.mg-s4', { autoAlpha: 0, y: -22, duration: 0.38, ease: 'power3.in' }, 5.95);

      // 05. 105+ Scale + Typed Impact Line (6.25s - 7.75s)
      tl.set('.mg-s5', { autoAlpha: 1 }, 6.25)
        .fromTo(
          '.mg-s5-num',
          { scale: 0.8, opacity: 0, y: 20 },
          { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.4)' },
          6.25
        )
        .to(
          '.mg-s5-type',
          { text: { value: 'Production Websites & Enterprise Systems Delivered', delimiter: '' }, duration: 0.85, ease: 'none' },
          6.5
        )
        .to('.mg-s5', { autoAlpha: 0, scale: 1.06, duration: 0.38, ease: 'power3.in' }, 7.45);

      // 06. Typed Commercial Ecosystems (7.75s - 9.35s)
      tl.set('.mg-s6', { autoAlpha: 1 }, 7.75)
        .to(
          '.mg-s6-type1',
          { text: { value: 'E-Commerce • SaaS • Dropshipping', delimiter: '' }, duration: 0.75, ease: 'none' },
          7.8
        )
        .to(
          '.mg-s6-type2',
          { text: { value: 'LMS Portals • Inventory ERP • FinTech', delimiter: '' }, duration: 0.75, ease: 'none' },
          8.2
        )
        .to('.mg-s6', { autoAlpha: 0, y: -22, duration: 0.38, ease: 'power3.in' }, 9.05);

      // 07. Signature 3D & GSAP Craft (9.35s - 10.95s)
      tl.set('.mg-s7', { autoAlpha: 1 }, 9.35)
        .fromTo(
          '.mg-s7-kicker',
          { opacity: 0, letterSpacing: '0.5em' },
          { opacity: 1, letterSpacing: '0.34em', duration: 0.45, ease: 'power2.out' },
          9.35
        )
        .to(
          '.mg-s7-type',
          { text: { value: 'Three.js 3D & GSAP Motion', delimiter: '' }, duration: 0.85, ease: 'none' },
          9.55
        )
        .to('.mg-s7', { autoAlpha: 0, rotateX: -20, duration: 0.38, ease: 'power3.in' }, 10.65);

      // 08. Architecture & Speed (10.95s - 12.45s)
      tl.set('.mg-s8', { autoAlpha: 1 }, 10.95)
        .to(
          '.mg-s8-type1',
          { text: { value: 'MERN Stack • MongoDB Atlas', delimiter: '' }, duration: 0.7, ease: 'none' },
          11.0
        )
        .to(
          '.mg-s8-type2',
          { text: { value: 'Engineered for Sub-Second Speed & 99+ Vitals', delimiter: '' }, duration: 0.75, ease: 'none' },
          11.35
        )
        .to('.mg-s8', { autoAlpha: 0, y: -20, duration: 0.38, ease: 'power3.in' }, 12.15);

      // 09. Typed Direct Contact Coordinates (12.45s - 14.15s)
      tl.set('.mg-s9', { autoAlpha: 1 }, 12.45)
        .fromTo(
          '.mg-s9-label',
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.35, stagger: 0.08 },
          12.45
        )
        .to('.mg-s9-phone', { text: { value: '01768037870', delimiter: '' }, duration: 0.6, ease: 'none' }, 12.6)
        .to('.mg-s9-email', { text: { value: 'akwebdev69@gmail.com', delimiter: '' }, duration: 0.75, ease: 'none' }, 12.7)
        .to('.mg-s9-git', { text: { value: 'github.com/akweb69', delimiter: '' }, duration: 0.7, ease: 'none' }, 12.8)
        .to('.mg-s9', { autoAlpha: 0, y: -20, duration: 0.38, ease: 'power3.in' }, 13.85);

      // 10. Finale Typed Statement & Smooth Portal Exit (14.15s - 15.65s)
      tl.set('.mg-s10', { autoAlpha: 1 }, 14.15)
        .to(
          '.mg-s10-type',
          { text: { value: "Let's Build Something Extraordinary", delimiter: '' }, duration: 0.85, ease: 'none' },
          14.2
        )
        .to(
          overlay,
          {
            opacity: 0,
            scale: 1.05,
            duration: 0.65,
            ease: 'power3.inOut',
          },
          15.1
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
      {/* Continuous Motion Graphics Architectural Backdrop */}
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

        {/* Precision Studio Corner Brackets */}
        <div className="hidden sm:block absolute top-8 left-12 w-5 h-5 border-t border-l border-purple-300/25" />
        <div className="hidden sm:block absolute bottom-8 left-12 w-5 h-5 border-b border-l border-purple-300/25" />
        <div className="hidden sm:block absolute bottom-8 right-12 w-5 h-5 border-b border-r border-purple-300/25" />
      </div>

      {/* Minimal Top-Right Skip Control */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute top-6 right-6 sm:top-8 sm:right-12 z-30 text-[11px] font-mono tracking-[0.26em] uppercase text-white/55 hover:text-white transition-colors"
      >
        Skip Intro →
      </button>

      {/* Minimal Professional Preloader */}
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

      {/* Center 10-Scene Typing & Motion Graphics Stage */}
      <div
        className="relative z-20 w-full max-w-4xl h-[320px] flex items-center justify-center text-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* 01. Brand Logo Reveal + Typed Tagline */}
        <div className="mg-s1 invisible absolute inset-0 flex flex-col items-center justify-center gap-5">
          <img
            src={logoImg}
            alt="Abu Kalam"
            className="mg-s1-logo h-16 sm:h-20 w-auto object-contain drop-shadow-[0_0_30px_rgba(212,175,55,0.28)]"
          />
          <p className="text-xs sm:text-sm font-mono tracking-[0.3em] uppercase text-purple-200/80 min-h-[20px]">
            <span className="mg-s1-type" />
            <span className="mg-caret text-[#e2c275] ml-0.5">|</span>
          </p>
        </div>

        {/* 02. Circular Portrait Iris + Typed Location */}
        <div className="mg-s2 invisible absolute inset-0 flex flex-col items-center justify-center gap-5">
          <div className="mg-s2-photo w-32 h-32 sm:w-36 sm:h-36 rounded-full p-[3px] bg-gradient-to-tr from-[#e2c275] via-[#c084fc] to-[#f472b6] shadow-[0_0_50px_rgba(192,132,252,0.4)]">
            <img
              src={idPhoto}
              alt="Abu Kalam"
              className="w-full h-full rounded-full object-cover object-top"
            />
          </div>
          <p className="text-xs sm:text-sm font-mono tracking-[0.28em] uppercase text-purple-200/85 min-h-[20px]">
            <span className="mg-s2-type" />
            <span className="mg-caret text-pink-300 ml-0.5">|</span>
          </p>
        </div>

        {/* 03. 3D Kinetic Name + Typed Subtitle */}
        <div
          className="mg-s3 invisible absolute inset-0 flex flex-col items-center justify-center gap-4"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <h1 className="text-5xl sm:text-7xl lg:text-[84px] font-bold tracking-[0.08em] uppercase flex flex-wrap justify-center">
            {'ABU KALAM'.split('').map((ch, idx) => (
              <span
                key={idx}
                className="mg-name-char inline-block text-lavender-glow leading-[1.25] py-1 will-change-transform"
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </h1>
          <p className="text-xs sm:text-sm font-mono tracking-[0.24em] uppercase text-slate-300/85 min-h-[20px]">
            <span className="mg-s3-type" />
            <span className="mg-caret text-purple-300 ml-0.5">|</span>
          </p>
        </div>

        {/* 04. Typed Primary Designation */}
        <div className="mg-s4 invisible absolute inset-0 flex flex-col items-center justify-center gap-3">
          <p className="mg-s4-kicker text-[11px] font-mono tracking-[0.34em] uppercase text-[#e2c275]">
            CORE ROLE
          </p>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white min-h-[60px]">
            <span className="mg-s4-type" />
            <span className="mg-caret text-purple-300 ml-1">|</span>
          </h2>
          <div className="mg-s4-line w-28 h-[1.5px] bg-gradient-to-r from-transparent via-purple-400 to-transparent origin-center" />
        </div>

        {/* 05. 105+ Scale + Typed Statement */}
        <div className="mg-s5 invisible absolute inset-0 flex flex-col items-center justify-center gap-3">
          <span className="mg-s5-num text-6xl sm:text-8xl font-bold text-lavender-glow leading-none">
            105+
          </span>
          <p className="text-xs sm:text-sm font-mono tracking-[0.26em] uppercase text-slate-300/85 min-h-[22px]">
            <span className="mg-s5-type" />
            <span className="mg-caret text-pink-300 ml-0.5">|</span>
          </p>
        </div>

        {/* 06. Typed Commercial Ecosystems */}
        <div className="mg-s6 invisible absolute inset-0 flex flex-col items-center justify-center gap-3">
          <div className="text-2xl sm:text-4xl lg:text-5xl font-semibold text-white min-h-[48px]">
            <span className="mg-s6-type1" />
          </div>
          <div className="text-xl sm:text-3xl lg:text-4xl font-bold text-lavender-glow leading-[1.3] min-h-[44px]">
            <span className="mg-s6-type2" />
            <span className="mg-caret text-pink-300 ml-1">|</span>
          </div>
        </div>

        {/* 07. Signature 3D & GSAP Motion */}
        <div className="mg-s7 invisible absolute inset-0 flex flex-col items-center justify-center gap-3">
          <span className="mg-s7-kicker text-[11px] font-mono uppercase text-[#e2c275]">
            SIGNATURE CRAFT
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-lavender-glow leading-[1.3] min-h-[64px]">
            <span className="mg-s7-type" />
            <span className="mg-caret text-white ml-1">|</span>
          </h2>
        </div>

        {/* 08. Architecture & Speed */}
        <div className="mg-s8 invisible absolute inset-0 flex flex-col items-center justify-center gap-3">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-semibold text-white min-h-[48px]">
            <span className="mg-s8-type1" />
          </h2>
          <p className="text-xs sm:text-sm font-mono tracking-[0.24em] uppercase text-emerald-300/90 min-h-[22px]">
            <span className="mg-s8-type2" />
            <span className="mg-caret text-emerald-300 ml-0.5">|</span>
          </p>
        </div>

        {/* 09. Typed Direct Contact Coordinates */}
        <div className="mg-s9 invisible absolute inset-0 flex flex-col items-center justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-white/15 w-full max-w-2xl">
            <div className="sm:px-6 flex flex-col items-center gap-1.5">
              <span className="mg-s9-label text-[10px] font-mono tracking-[0.28em] uppercase text-purple-300/70">
                Phone / WhatsApp
              </span>
              <span className="text-sm sm:text-base font-mono text-white min-h-[24px]">
                <span className="mg-s9-phone" />
              </span>
            </div>
            <div className="sm:px-6 flex flex-col items-center gap-1.5">
              <span className="mg-s9-label text-[10px] font-mono tracking-[0.28em] uppercase text-purple-300/70">
                Email
              </span>
              <span className="text-sm sm:text-base font-mono text-white min-h-[24px]">
                <span className="mg-s9-email" />
              </span>
            </div>
            <div className="sm:px-6 flex flex-col items-center gap-1.5">
              <span className="mg-s9-label text-[10px] font-mono tracking-[0.28em] uppercase text-purple-300/70">
                GitHub
              </span>
              <span className="text-sm sm:text-base font-mono text-white min-h-[24px]">
                <span className="mg-s9-git" />
              </span>
            </div>
          </div>
        </div>

        {/* 10. Finale Typed Statement */}
        <div className="mg-s10 invisible absolute inset-0 flex flex-col items-center justify-center gap-2">
          <p className="text-[11px] font-mono tracking-[0.36em] uppercase text-[#e2c275]">
            ABU KALAM STUDIO
          </p>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-lavender-glow leading-[1.3] min-h-[56px]">
            <span className="mg-s10-type" />
            <span className="mg-caret text-white ml-1">|</span>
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
