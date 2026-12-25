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

  // Phase 2: 10 Distinct 3D GSAP Animations (Each scene has its own unique 3D choreography)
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

      tl.to(progressBarRef.current, { scaleX: 1, duration: 13.8, ease: 'none' }, 0);

      // 01. Horizontal Light-Wipe + 3D Skew Glide
      tl.set('.mg-s1', { autoAlpha: 1 }, 0.05)
        .fromTo(
          '.mg-s1-logo',
          { clipPath: 'inset(0 100% 0 0)', opacity: 0.2, scale: 0.94 },
          { clipPath: 'inset(0 0% 0 0)', opacity: 1, scale: 1, duration: 0.75, ease: 'expo.out' },
          0.05
        )
        .fromTo(
          '.mg-s1-sub',
          { x: -45, skewX: 18, opacity: 0 },
          { x: 0, skewX: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
          0.35
        )
        .to('.mg-s1', { autoAlpha: 0, x: 40, skewX: -10, duration: 0.36, ease: 'power3.in' }, 1.15);

      // 02. 3D Y-Axis Card Flip + Circular Iris Reveal
      tl.set('.mg-s2', { autoAlpha: 1 }, 1.45)
        .fromTo(
          '.mg-s2-photo',
          { rotateY: -90, z: -120, clipPath: 'circle(0% at 50% 50%)', opacity: 0 },
          { rotateY: 0, z: 0, clipPath: 'circle(75% at 50% 50%)', opacity: 1, duration: 0.85, ease: 'back.out(1.3)' },
          1.45
        )
        .fromTo(
          '.mg-s2-loc',
          { y: 26, opacity: 0, letterSpacing: '0.5em' },
          { y: 0, opacity: 1, letterSpacing: '0.32em', duration: 0.6, ease: 'power3.out' },
          1.75
        )
        .to('.mg-s2', { autoAlpha: 0, rotateY: 55, z: -80, duration: 0.38, ease: 'power3.in' }, 2.65);

      // 03. 3D Per-Character Domino Flip (ABU KALAM) + Typed Role
      tl.set('.mg-s3', { autoAlpha: 1 }, 2.95)
        .fromTo(
          '.mg-name-char',
          { y: 40, z: -60, rotateX: -95, opacity: 0 },
          {
            y: 0,
            z: 0,
            rotateX: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.035,
            ease: 'back.out(1.5)',
            transformOrigin: '50% 50% -22px',
          },
          2.95
        )
        .fromTo(
          '.mg-s3-sub',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
          3.35
        )
        .to('.mg-s3', { autoAlpha: 0, rotateX: 35, y: -28, duration: 0.38, ease: 'power3.in' }, 4.15);

      // 04. 3D Z-Depth Camera Zoom-Out + Letter-Spacing Condense
      tl.set('.mg-s4', { autoAlpha: 1 }, 4.45)
        .fromTo(
          '.mg-s4-title',
          { scale: 1.48, z: 160, opacity: 0, filter: 'blur(12px)', letterSpacing: '0.2em' },
          { scale: 1, z: 0, opacity: 1, filter: 'blur(0px)', letterSpacing: '-0.02em', duration: 0.75, ease: 'expo.out' },
          4.45
        )
        .fromTo(
          '.mg-s4-line',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.55, ease: 'expo.out' },
          4.75
        )
        .to('.mg-s4', { autoAlpha: 0, scale: 0.85, z: -100, duration: 0.36, ease: 'power3.in' }, 5.55);

      // 05. 3D Elastic Scale Pop (105+) + Right Slide Caption
      tl.set('.mg-s5', { autoAlpha: 1 }, 5.85)
        .fromTo(
          '.mg-s5-num',
          { scale: 0.35, rotateZ: -10, z: -120, opacity: 0 },
          { scale: 1, rotateZ: 0, z: 0, opacity: 1, duration: 0.85, ease: 'elastic.out(1, 0.55)' },
          5.85
        )
        .fromTo(
          '.mg-s5-cap',
          { x: 65, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.55, ease: 'power3.out' },
          6.1
        )
        .to('.mg-s5', { autoAlpha: 0, y: 26, scale: 1.08, duration: 0.36, ease: 'power3.in' }, 7.0);

      // 06. Opposing 3D Yaw Shear Split
      tl.set('.mg-s6', { autoAlpha: 1 }, 7.3)
        .fromTo(
          '.mg-s6-left',
          { x: -110, rotateY: 28, opacity: 0 },
          { x: 0, rotateY: 0, opacity: 1, duration: 0.65, ease: 'expo.out' },
          7.3
        )
        .fromTo(
          '.mg-s6-right',
          { x: 110, rotateY: -28, opacity: 0 },
          { x: 0, rotateY: 0, opacity: 1, duration: 0.65, ease: 'expo.out' },
          7.4
        )
        .to('.mg-s6-left', { x: 70, opacity: 0, duration: 0.35, ease: 'power2.in' }, 8.3)
        .to('.mg-s6-right', { x: -70, opacity: 0, duration: 0.35, ease: 'power2.in' }, 8.3);

      // 07. Alternating 3D Per-Word Spiral Tilt (Three.js 3D & GSAP Motion)
      tl.set('.mg-s7', { autoAlpha: 1 }, 8.6)
        .fromTo(
          '.mg-s7-word',
          {
            y: (i) => (i % 2 === 0 ? -36 : 36),
            rotateX: (i) => (i % 2 === 0 ? 65 : -65),
            rotateY: (i) => (i % 2 === 0 ? -25 : 25),
            opacity: 0,
          },
          {
            y: 0,
            rotateX: 0,
            rotateY: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: 'back.out(1.6)',
          },
          8.6
        )
        .to('.mg-s7', { autoAlpha: 0, rotateX: -28, z: -80, duration: 0.36, ease: 'power3.in' }, 9.7);

      // 08. Vertical Curtain Clip-Mask + Focus Sweep
      tl.set('.mg-s8', { autoAlpha: 1 }, 10.0)
        .fromTo(
          '.mg-s8-title',
          { clipPath: 'inset(100% 0 0 0)', y: 26, opacity: 0 },
          { clipPath: 'inset(0% 0 0 0)', y: 0, opacity: 1, duration: 0.65, ease: 'expo.out' },
          10.0
        )
        .fromTo(
          '.mg-s8-sub',
          { opacity: 0, letterSpacing: '0.45em' },
          { opacity: 1, letterSpacing: '0.24em', duration: 0.65, ease: 'power3.out' },
          10.25
        )
        .to('.mg-s8', { autoAlpha: 0, clipPath: 'inset(0 0 100% 0)', duration: 0.36, ease: 'power3.in' }, 11.15);

      // 09. 3D Book-Leaf Hinge Flip (Contact Coordinates)
      tl.set('.mg-s9', { autoAlpha: 1 }, 11.45)
        .fromTo(
          '.mg-s9-col',
          { rotateY: -78, opacity: 0, transformOrigin: 'left center' },
          { rotateY: 0, opacity: 1, duration: 0.65, stagger: 0.14, ease: 'back.out(1.2)' },
          11.45
        )
        .to('.mg-s9', { autoAlpha: 0, y: -22, duration: 0.36, ease: 'power3.in' }, 12.6);

      // 10. GSAP Typewriter Finale + 3D Portal Zoom Into Hero
      tl.set('.mg-s10', { autoAlpha: 1 }, 12.9)
        .to(
          '.mg-s10-type',
          { text: { value: "Let's Build Something Extraordinary", delimiter: '' }, duration: 0.9, ease: 'none' },
          12.95
        )
        .to(
          overlay,
          {
            opacity: 0,
            scale: 1.12,
            duration: 0.65,
            ease: 'power3.inOut',
          },
          13.95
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

      {/* Center 10-Scene Unique 3D Animations Stage */}
      <div
        className="relative z-20 w-full max-w-4xl h-[320px] flex items-center justify-center text-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* 01. Horizontal Light-Wipe + 3D Skew Glide */}
        <div className="mg-s1 invisible absolute inset-0 flex flex-col items-center justify-center gap-5">
          <img
            src={logoImg}
            alt="Abu Kalam"
            className="mg-s1-logo h-16 sm:h-20 w-auto object-contain drop-shadow-[0_0_30px_rgba(212,175,55,0.28)]"
          />
          <p className="mg-s1-sub text-xs sm:text-sm font-mono tracking-[0.32em] uppercase text-purple-200/80">
            CRAFTING DIGITAL EXCELLENCE
          </p>
        </div>

        {/* 02. 3D Y-Axis Card Flip + Circular Iris Portrait */}
        <div
          className="mg-s2 invisible absolute inset-0 flex flex-col items-center justify-center gap-5"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="mg-s2-photo w-32 h-32 sm:w-36 sm:h-36 rounded-full p-[3px] bg-gradient-to-tr from-[#e2c275] via-[#c084fc] to-[#f472b6] shadow-[0_0_50px_rgba(192,132,252,0.4)]">
            <img
              src={idPhoto}
              alt="Abu Kalam"
              className="w-full h-full rounded-full object-cover object-top"
            />
          </div>
          <p className="mg-s2-loc text-xs sm:text-sm font-mono uppercase text-purple-200/85">
            Based in Dhaka, Bangladesh
          </p>
        </div>

        {/* 03. 3D Per-Character Domino Flip */}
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
          <p className="mg-s3-sub text-xs sm:text-sm font-mono tracking-[0.26em] uppercase text-slate-300/85">
            Software Engineer &amp; Creative Technologist
          </p>
        </div>

        {/* 04. 3D Z-Depth Camera Zoom-Out + Letter Condense */}
        <div
          className="mg-s4 invisible absolute inset-0 flex flex-col items-center justify-center gap-4"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <p className="text-[11px] font-mono tracking-[0.34em] uppercase text-[#e2c275]">
            CORE ROLE
          </p>
          <h2 className="mg-s4-title text-3xl sm:text-5xl lg:text-6xl font-semibold text-white">
            Full-Stack Software Engineer
          </h2>
          <div className="mg-s4-line w-28 h-[1.5px] bg-gradient-to-r from-transparent via-purple-400 to-transparent origin-center" />
        </div>

        {/* 05. 3D Elastic Scale Pop + Slide Caption */}
        <div
          className="mg-s5 invisible absolute inset-0 flex flex-col items-center justify-center gap-3"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <span className="mg-s5-num text-6xl sm:text-8xl font-bold text-lavender-glow leading-none inline-block">
            105+
          </span>
          <p className="mg-s5-cap text-xs sm:text-sm font-mono tracking-[0.26em] uppercase text-slate-300/85">
            Production Websites &amp; Enterprise Systems
          </p>
        </div>

        {/* 06. Opposing 3D Yaw Shear Split */}
        <div
          className="mg-s6 invisible absolute inset-0 flex flex-col items-center justify-center gap-3"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="mg-s6-left text-2xl sm:text-4xl lg:text-5xl font-semibold text-white">
            E-Commerce • SaaS • Dropshipping
          </div>
          <div className="mg-s6-right text-xl sm:text-3xl lg:text-4xl font-bold text-lavender-glow leading-[1.3]">
            LMS Portals • Inventory ERP • FinTech
          </div>
        </div>

        {/* 07. Alternating 3D Per-Word Spiral Tilt */}
        <div
          className="mg-s7 invisible absolute inset-0 flex flex-col items-center justify-center gap-4"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <span className="text-[11px] font-mono tracking-[0.34em] uppercase text-[#e2c275]">
            SIGNATURE CRAFT
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold flex flex-wrap justify-center gap-x-3.5">
            {['Three.js', '3D', '&', 'GSAP', 'Motion'].map((word, idx) => (
              <span
                key={idx}
                className={`mg-s7-word inline-block leading-[1.3] ${
                  idx >= 2 ? 'text-lavender-glow' : 'text-white'
                }`}
              >
                {word}
              </span>
            ))}
          </h2>
        </div>

        {/* 08. Vertical Curtain Clip-Mask + Focus Sweep */}
        <div className="mg-s8 invisible absolute inset-0 flex flex-col items-center justify-center gap-3">
          <h2 className="mg-s8-title text-2xl sm:text-4xl lg:text-5xl font-semibold text-white">
            MERN Stack • MongoDB Atlas
          </h2>
          <p className="mg-s8-sub text-xs sm:text-sm font-mono uppercase text-emerald-300/90">
            Sub-Second Speed • 99+ Core Web Vitals
          </p>
        </div>

        {/* 09. 3D Book-Leaf Hinge Flip (Contact Coordinates) */}
        <div
          className="mg-s9 invisible absolute inset-0 flex flex-col items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-white/15 w-full max-w-2xl">
            <div className="mg-s9-col sm:px-6 flex flex-col items-center gap-1.5">
              <span className="text-[10px] font-mono tracking-[0.28em] uppercase text-purple-300/70">
                Phone / WhatsApp
              </span>
              <span className="text-sm sm:text-base font-mono text-white">01768037870</span>
            </div>
            <div className="mg-s9-col sm:px-6 flex flex-col items-center gap-1.5">
              <span className="text-[10px] font-mono tracking-[0.28em] uppercase text-purple-300/70">
                Email
              </span>
              <span className="text-sm sm:text-base font-mono text-white">
                akwebdev69@gmail.com
              </span>
            </div>
            <div className="mg-s9-col sm:px-6 flex flex-col items-center gap-1.5">
              <span className="text-[10px] font-mono tracking-[0.28em] uppercase text-purple-300/70">
                GitHub
              </span>
              <span className="text-sm sm:text-base font-mono text-white">
                github.com/akweb69
              </span>
            </div>
          </div>
        </div>

        {/* 10. GSAP Typewriter Finale */}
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
