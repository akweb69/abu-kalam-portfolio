import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';
import { Phone, Mail, Github, ArrowUpRight } from 'lucide-react';
import logoImg from '../assets/abu-kalam-nav-logo.webp';
import idPhoto from '../assets/abu-kalam-id.jpg';

gsap.registerPlugin(TextPlugin);

export default function IntroSplash({ onComplete }) {
  const overlayRef = useRef(null);
  const loaderRef = useRef(null);
  const progressBarRef = useRef(null);
  const counterRef = useRef(null);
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

    const minDelay = new Promise((resolve) => setTimeout(resolve, 650));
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

  // Phase 2: 10 Distinct 3D GSAP + Smooth Typing Animations with Balanced Hold Times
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

      // Smooth 17.8s total progress bar
      tl.to(progressBarRef.current, { scaleX: 1, duration: 17.5, ease: 'none' }, 0);

      // 01. Horizontal Light-Wipe + Typed Tagline (0.05s - 1.6s)
      tl.set('.mg-s1', { autoAlpha: 1 }, 0.05)
        .fromTo(
          '.mg-s1-logo',
          { clipPath: 'inset(0 100% 0 0)', opacity: 0.2, scale: 0.94 },
          { clipPath: 'inset(0 0% 0 0)', opacity: 1, scale: 1, duration: 0.7, ease: 'expo.out' },
          0.05
        )
        .to(
          '.mg-s1-type',
          { text: { value: 'CRAFTING DIGITAL EXCELLENCE', delimiter: '' }, duration: 0.65, ease: 'none' },
          0.35
        )
        .to('.mg-s1', { autoAlpha: 0, x: 40, skewX: -8, duration: 0.35, ease: 'power3.in' }, 1.35);

      // 02. 3D Y-Axis Card Flip + Circular Iris Portrait + Typed Location (1.65s - 3.25s)
      tl.set('.mg-s2', { autoAlpha: 1 }, 1.65)
        .fromTo(
          '.mg-s2-photo',
          { rotateY: -85, z: -100, clipPath: 'circle(0% at 50% 50%)', opacity: 0 },
          { rotateY: 0, z: 0, clipPath: 'circle(75% at 50% 50%)', opacity: 1, duration: 0.75, ease: 'back.out(1.3)' },
          1.65
        )
        .to(
          '.mg-s2-type',
          { text: { value: 'Based in Dhaka, Bangladesh', delimiter: '' }, duration: 0.65, ease: 'none' },
          1.95
        )
        .to('.mg-s2', { autoAlpha: 0, rotateY: 50, z: -70, duration: 0.35, ease: 'power3.in' }, 2.95);

      // 03. FIXED: 3D Per-Character Domino Flip (ABU KALAM) + Typed Role with Generous 1.1s Hold (3.25s - 5.75s)
      tl.set('.mg-s3', { autoAlpha: 1 }, 3.25)
        .fromTo(
          '.mg-name-char',
          { y: 38, z: -55, rotateX: -90, opacity: 0 },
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
          3.25
        )
        .to(
          '.mg-s3-type',
          { text: { value: 'Software Engineer & Creative Technologist', delimiter: '' }, duration: 0.75, ease: 'none' },
          3.6
        )
        .to('.mg-s3', { autoAlpha: 0, rotateX: 25, y: -22, duration: 0.4, ease: 'power3.in' }, 5.35);

      // 04. 3D Z-Depth Zoom + Golden Line + Typed Subline (5.75s - 7.5s)
      tl.set('.mg-s4', { autoAlpha: 1 }, 5.75)
        .fromTo(
          '.mg-s4-title',
          { scale: 1.24, z: 60, opacity: 0, filter: 'blur(5px)', letterSpacing: '0.12em' },
          { scale: 1, z: 0, opacity: 1, filter: 'blur(0px)', letterSpacing: '-0.02em', duration: 0.6, ease: 'expo.out' },
          5.75
        )
        .fromTo(
          '.mg-s4-line',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.5, ease: 'expo.out' },
          6.0
        )
        .to(
          '.mg-s4-type',
          { text: { value: 'Scalable Architecture • Clean Engineering', delimiter: '' }, duration: 0.7, ease: 'none' },
          6.1
        )
        .to('.mg-s4', { autoAlpha: 0, scale: 0.9, z: -60, duration: 0.38, ease: 'power3.in' }, 7.15);

      // 05. 3D Elastic Pop + Live Count-Up (0+ -> 105+) + Typed Impact Line (7.5s - 9.25s)
      const countObj = { val: 0 };
      tl.set('.mg-s5', { autoAlpha: 1 }, 7.5)
        .fromTo(
          '.mg-s5-num',
          { scale: 0.4, rotateZ: -10, z: -100, opacity: 0 },
          { scale: 1, rotateZ: 0, z: 0, opacity: 1, duration: 0.75, ease: 'elastic.out(1, 0.55)' },
          7.5
        )
        .to(
          countObj,
          {
            val: 105,
            duration: 0.9,
            ease: 'power2.out',
            onUpdate: () => {
              if (counterRef.current) {
                counterRef.current.textContent = `${Math.round(countObj.val)}+`;
              }
            },
          },
          7.55
        )
        .to(
          '.mg-s5-type',
          { text: { value: 'Production Websites & Enterprise Systems', delimiter: '' }, duration: 0.7, ease: 'none' },
          7.8
        )
        .to('.mg-s5', { autoAlpha: 0, y: 24, scale: 1.06, duration: 0.35, ease: 'power3.in' }, 8.9);

      // 06. Opposing 3D Yaw Shear + Typed Second Line (9.15s - 10.8s)
      tl.set('.mg-s6', { autoAlpha: 1 }, 9.15)
        .fromTo(
          '.mg-s6-left',
          { x: -95, rotateY: 24, opacity: 0 },
          { x: 0, rotateY: 0, opacity: 1, duration: 0.6, ease: 'expo.out' },
          9.15
        )
        .to(
          '.mg-s6-type',
          { text: { value: 'LMS Portals • Inventory ERP • FinTech', delimiter: '' }, duration: 0.75, ease: 'none' },
          9.4
        )
        .to('.mg-s6', { autoAlpha: 0, y: -22, duration: 0.35, ease: 'power3.in' }, 10.5);

      // 07. Alternating 3D Per-Word Spiral Tilt + Typed Craft Subline (10.8s - 12.45s)
      tl.set('.mg-s7', { autoAlpha: 1 }, 10.8)
        .fromTo(
          '.mg-s7-word',
          {
            y: (i) => (i % 2 === 0 ? -32 : 32),
            rotateX: (i) => (i % 2 === 0 ? 60 : -60),
            rotateY: (i) => (i % 2 === 0 ? -20 : 20),
            opacity: 0,
          },
          {
            y: 0,
            rotateX: 0,
            rotateY: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'back.out(1.5)',
          },
          10.8
        )
        .to(
          '.mg-s7-type',
          { text: { value: 'Interactive WebGL & 60 FPS Choreography', delimiter: '' }, duration: 0.7, ease: 'none' },
          11.15
        )
        .to('.mg-s7', { autoAlpha: 0, rotateX: -24, z: -70, duration: 0.35, ease: 'power3.in' }, 12.15);

      // 08. Vertical Curtain Clip-Mask + Focus Sweep (12.45s - 14.0s)
      tl.set('.mg-s8', { autoAlpha: 1 }, 12.45)
        .fromTo(
          '.mg-s8-title',
          { clipPath: 'inset(100% 0 0 0)', y: 24, opacity: 0 },
          { clipPath: 'inset(0% 0 0 0)', y: 0, opacity: 1, duration: 0.6, ease: 'expo.out' },
          12.45
        )
        .to(
          '.mg-s8-type',
          { text: { value: 'Sub-Second Speed • 99+ Core Web Vitals', delimiter: '' }, duration: 0.7, ease: 'none' },
          12.75
        )
        .to('.mg-s8', { autoAlpha: 0, clipPath: 'inset(0 0 100% 0)', duration: 0.35, ease: 'power3.in' }, 13.7);

      // 09. Premium 3D Glass Contact Cards + Highlighted Titles + Clickable CTA (14.0s - 16.5s)
      tl.set('.mg-s9', { autoAlpha: 1 }, 14.0)
        .fromTo(
          '.mg-s9-head',
          { y: -18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' },
          14.0
        )
        .to(
          '.mg-s9-sub',
          { text: { value: 'Contact Now — Click Any Channel to Connect Instantly', delimiter: '' }, duration: 0.75, ease: 'none' },
          14.15
        )
        .fromTo(
          '.mg-s9-col',
          { rotateY: -65, y: 24, opacity: 0, transformOrigin: 'left center' },
          { rotateY: 0, y: 0, opacity: 1, duration: 0.65, stagger: 0.14, ease: 'back.out(1.25)' },
          14.2
        )
        .to('.mg-s9-phone', { text: { value: '01768037870', delimiter: '' }, duration: 0.55, ease: 'none' }, 14.4)
        .to('.mg-s9-email', { text: { value: 'akwebdev69@gmail.com', delimiter: '' }, duration: 0.65, ease: 'none' }, 14.5)
        .to('.mg-s9-git', { text: { value: 'github.com/akweb69', delimiter: '' }, duration: 0.6, ease: 'none' }, 14.6)
        .fromTo(
          '.mg-s9-cta',
          { y: 16, scale: 0.9, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.4)' },
          14.85
        )
        .to('.mg-s9', { autoAlpha: 0, y: -22, scale: 0.97, duration: 0.38, ease: 'power3.in' }, 16.2);

      // 10. GSAP Typewriter Finale + 3D Portal Zoom Into Hero (16.55s - 18.1s)
      tl.set('.mg-s10', { autoAlpha: 1 }, 16.55)
        .to(
          '.mg-s10-type',
          { text: { value: "Let's Build Something Extraordinary", delimiter: '' }, duration: 0.85, ease: 'none' },
          16.6
        )
        .to(
          overlay,
          {
            opacity: 0,
            scale: 1.1,
            duration: 0.6,
            ease: 'power3.inOut',
          },
          17.6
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

      {/* Center 10-Scene Unique 3D + Typing Animations Stage */}
      <div
        className="relative z-20 w-full max-w-4xl h-[320px] flex items-center justify-center text-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* 01. Horizontal Light-Wipe + Typed Tagline */}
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

        {/* 02. 3D Y-Axis Card Flip + Circular Iris Portrait + Typed Location */}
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
          <p className="text-xs sm:text-sm font-mono tracking-[0.28em] uppercase text-purple-200/85 min-h-[20px]">
            <span className="mg-s2-type" />
            <span className="mg-caret text-pink-300 ml-0.5">|</span>
          </p>
        </div>

        {/* 03. 3D Per-Character Domino Flip + Typed Subtitle */}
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
          <p className="text-xs sm:text-sm font-mono tracking-[0.26em] uppercase text-slate-300/85 min-h-[20px]">
            <span className="mg-s3-type" />
            <span className="mg-caret text-purple-300 ml-0.5">|</span>
          </p>
        </div>

        {/* 04. 3D Z-Depth Zoom + Golden Line + Typed Subline */}
        <div
          className="mg-s4 invisible absolute inset-0 flex flex-col items-center justify-center gap-3.5"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <p className="text-[11px] font-mono tracking-[0.34em] uppercase text-[#e2c275]">
            CORE ROLE
          </p>
          <h2 className="mg-s4-title text-3xl sm:text-5xl lg:text-6xl font-semibold text-white">
            Full-Stack Software Engineer
          </h2>
          <div className="mg-s4-line w-28 h-[1.5px] bg-gradient-to-r from-transparent via-purple-400 to-transparent origin-center" />
          <p className="text-xs sm:text-sm font-mono tracking-[0.24em] uppercase text-purple-200/80 min-h-[20px]">
            <span className="mg-s4-type" />
            <span className="mg-caret text-[#e2c275] ml-0.5">|</span>
          </p>
        </div>

        {/* 05. 3D Elastic Scale Pop + Live Count-Up (0+ -> 105+) + Typed Caption */}
        <div
          className="mg-s5 invisible absolute inset-0 flex flex-col items-center justify-center gap-3"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <span
            ref={counterRef}
            className="mg-s5-num text-6xl sm:text-8xl font-bold text-lavender-glow leading-none inline-block"
          >
            0+
          </span>
          <p className="text-xs sm:text-sm font-mono tracking-[0.26em] uppercase text-slate-300/85 min-h-[22px]">
            <span className="mg-s5-type" />
            <span className="mg-caret text-pink-300 ml-0.5">|</span>
          </p>
        </div>

        {/* 06. Opposing 3D Yaw Shear + Typed Ecosystems */}
        <div
          className="mg-s6 invisible absolute inset-0 flex flex-col items-center justify-center gap-3"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="mg-s6-left text-2xl sm:text-4xl lg:text-5xl font-semibold text-white">
            E-Commerce • SaaS • Dropshipping
          </div>
          <div className="text-xl sm:text-3xl lg:text-4xl font-bold text-lavender-glow leading-[1.3] min-h-[44px]">
            <span className="mg-s6-type" />
            <span className="mg-caret text-pink-300 ml-1">|</span>
          </div>
        </div>

        {/* 07. Alternating 3D Per-Word Spiral Tilt + Typed Subline */}
        <div
          className="mg-s7 invisible absolute inset-0 flex flex-col items-center justify-center gap-3.5"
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
          <p className="text-xs sm:text-sm font-mono tracking-[0.22em] uppercase text-purple-200/80 min-h-[20px]">
            <span className="mg-s7-type" />
            <span className="mg-caret text-white ml-0.5">|</span>
          </p>
        </div>

        {/* 08. Vertical Curtain Clip-Mask + Typed Speed Subline */}
        <div className="mg-s8 invisible absolute inset-0 flex flex-col items-center justify-center gap-3">
          <h2 className="mg-s8-title text-2xl sm:text-4xl lg:text-5xl font-semibold text-white">
            MERN Stack • MongoDB Atlas
          </h2>
          <p className="text-xs sm:text-sm font-mono tracking-[0.24em] uppercase text-emerald-300/90 min-h-[22px]">
            <span className="mg-s8-type" />
            <span className="mg-caret text-emerald-300 ml-0.5">|</span>
          </p>
        </div>

        {/* 09. Premium 3D Glass Contact Cards + Highlighted Titles + Clickable CTA */}
        <div
          className="mg-s9 invisible absolute inset-0 flex flex-col items-center justify-center gap-5"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="mg-s9-head flex flex-col items-center gap-1.5">
            <span className="text-[10px] font-mono tracking-[0.34em] uppercase text-[#e2c275]">
              FOR YOUR NEXT PROJECT OR BUSINESS
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Ready to <span className="text-lavender-glow">Scale Your Business?</span>
            </h3>
            <p className="text-[11px] sm:text-xs font-mono tracking-[0.18em] uppercase text-emerald-300/90 min-h-[18px]">
              <span className="mg-s9-sub" />
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full max-w-3xl">
            <a
              href="https://wa.me/8801768037870"
              target="_blank"
              rel="noreferrer"
              className="mg-s9-col group rounded-2xl px-5 py-4 bg-gradient-to-b from-white/[0.06] to-white/[0.015] border border-purple-300/25 hover:border-purple-300/65 backdrop-blur-xl shadow-[0_20px_50px_-15px_rgba(0,0,0,0.75),0_0_30px_rgba(168,85,247,0.14)] flex flex-col items-center gap-2 transition"
            >
              <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-300/30 flex items-center justify-center text-purple-200 group-hover:scale-110 transition-transform">
                <Phone className="w-4 h-4" />
              </div>
              <span className="text-[9px] font-mono tracking-[0.24em] uppercase text-purple-200/70">
                Call • WhatsApp
              </span>
              <span className="text-sm sm:text-base font-mono font-semibold text-white min-h-[22px]">
                <span className="mg-s9-phone" />
              </span>
              <span className="text-[9px] font-mono uppercase tracking-widest text-emerald-300/90">
                Click to Chat →
              </span>
            </a>

            <a
              href="mailto:akwebdev69@gmail.com"
              className="mg-s9-col group rounded-2xl px-5 py-4 bg-gradient-to-b from-white/[0.06] to-white/[0.015] border border-pink-300/25 hover:border-pink-300/65 backdrop-blur-xl shadow-[0_20px_50px_-15px_rgba(0,0,0,0.75),0_0_30px_rgba(244,114,182,0.14)] flex flex-col items-center gap-2 transition"
            >
              <div className="w-9 h-9 rounded-xl bg-pink-500/15 border border-pink-300/30 flex items-center justify-center text-pink-200 group-hover:scale-110 transition-transform">
                <Mail className="w-4 h-4" />
              </div>
              <span className="text-[9px] font-mono tracking-[0.24em] uppercase text-pink-200/70">
                Direct Email
              </span>
              <span className="text-sm sm:text-base font-mono font-semibold text-white min-h-[22px]">
                <span className="mg-s9-email" />
              </span>
              <span className="text-[9px] font-mono uppercase tracking-widest text-pink-300/90">
                Send Email →
              </span>
            </a>

            <a
              href="https://github.com/akweb69"
              target="_blank"
              rel="noreferrer"
              className="mg-s9-col group rounded-2xl px-5 py-4 bg-gradient-to-b from-white/[0.06] to-white/[0.015] border border-[#e2c275]/25 hover:border-[#e2c275]/65 backdrop-blur-xl shadow-[0_20px_50px_-15px_rgba(0,0,0,0.75),0_0_30px_rgba(226,194,117,0.12)] flex flex-col items-center gap-2 transition"
            >
              <div className="w-9 h-9 rounded-xl bg-[#e2c275]/15 border border-[#e2c275]/35 flex items-center justify-center text-[#f3dfa8] group-hover:scale-110 transition-transform">
                <Github className="w-4 h-4" />
              </div>
              <span className="text-[9px] font-mono tracking-[0.24em] uppercase text-[#e2c275]/80">
                GitHub Profile
              </span>
              <span className="text-sm sm:text-base font-mono font-semibold text-white min-h-[22px]">
                <span className="mg-s9-git" />
              </span>
              <span className="text-[9px] font-mono uppercase tracking-widest text-[#e2c275]/90">
                View Code →
              </span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              handleSkip();
              setTimeout(() => {
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }, 500);
            }}
            className="mg-s9-cta group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-gradient-to-r from-purple-600/90 via-fuchsia-600/85 to-indigo-600/90 border border-purple-300/45 text-white text-xs font-mono tracking-[0.18em] uppercase shadow-[0_0_35px_rgba(168,85,247,0.4)] hover:scale-[1.03] transition"
          >
            <span>Contact Now</span>
            <span className="w-7 h-7 rounded-full bg-white text-[#090714] flex items-center justify-center group-hover:rotate-45 transition-transform">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </button>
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
