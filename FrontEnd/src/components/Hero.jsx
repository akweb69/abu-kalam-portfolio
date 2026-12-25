import React, { useEffect, useRef, useState } from 'react';
import Hero3DCanvas from './canvas/Hero3DCanvas';
import idPhoto from '../assets/abu-kalam-id.jpg';
import { ArrowUpRight, MapPin, Phone, Mail, Github } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ANIMATED_WORDS = [
  'Technology',
  'Innovation',
  '3D Worlds',
  'Smart SaaS',
];

export default function Hero() {
  const heroRef = useRef(null);
  const revealLayerRef = useRef(null);
  const leftContentRef = useRef(null);
  const quoteBtnRef = useRef(null);
  const lanyardRigRef = useRef(null);
  const idCardRef = useRef(null);
  const animatedWordRef = useRef(null);
  const [wordIndex, setWordIndex] = useState(0);

  // Smooth 3D GSAP Per-Character Perspective Flip Animation for Hero H1
  // Smooth Lerp Cursor-Following Spotlight Reveal for Bottom-Center Portrait
  useEffect(() => {
    const heroEl = heroRef.current;
    const revealEl = revealLayerRef.current;
    if (!heroEl || !revealEl) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.7;
    let currentX = targetX;
    let currentY = targetY;
    let currentRadius = 0;
    let targetRadius = 0;
    let rafId;

    const handleMove = (e) => {
      const rect = heroEl.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      targetRadius = 240;
    };

    const handleLeave = () => {
      targetRadius = 0;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      currentRadius += (targetRadius - currentRadius) * 0.14;

      const r = Math.max(0, currentRadius);
      const mask =
        r > 1
          ? `radial-gradient(circle ${r.toFixed(1)}px at ${currentX.toFixed(1)}px ${currentY.toFixed(
              1
            )}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 45%, rgba(0,0,0,0.3) 75%, rgba(0,0,0,0) 100%)`
          : `radial-gradient(circle 0px at ${currentX.toFixed(1)}px ${currentY.toFixed(
              1
            )}px, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)`;

      revealEl.style.webkitMaskImage = mask;
      revealEl.style.maskImage = mask;

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    heroEl.addEventListener('mousemove', handleMove, { passive: true });
    heroEl.addEventListener('mouseenter', handleMove, { passive: true });
    heroEl.addEventListener('mouseleave', handleLeave, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      heroEl.removeEventListener('mousemove', handleMove);
      heroEl.removeEventListener('mouseenter', handleMove);
      heroEl.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const el = animatedWordRef.current;
      if (!el) return;
      const chars = el.querySelectorAll('.hero-3d-char');
      if (!chars.length) return;

      gsap.to(chars, {
        y: -20,
        z: -24,
        rotateX: 70,
        opacity: 0,
        duration: 0.36,
        stagger: 0.022,
        ease: 'power2.in',
        transformOrigin: '50% 50% -18px',
        onComplete: () => {
          setWordIndex((prev) => (prev + 1) % ANIMATED_WORDS.length);
        },
      });
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const el = animatedWordRef.current;
    if (!el) return;
    const chars = el.querySelectorAll('.hero-3d-char');
    if (!chars.length) return;

    gsap.fromTo(
      chars,
      {
        y: 22,
        z: -28,
        rotateX: -75,
        opacity: 0,
      },
      {
        y: 0,
        z: 0,
        rotateX: 0,
        opacity: 1,
        duration: 0.62,
        stagger: 0.03,
        ease: 'back.out(1.45)',
        transformOrigin: '50% 50% -18px',
      }
    );
  }, [wordIndex]);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const ctx = gsap.context(() => {
      // 1. Clean 3D GSAP Staggered Word & Element Entrance
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        '.hero-word-reveal',
        { y: 26, rotateX: -40, opacity: 0 },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.09,
          delay: 0.08,
          transformOrigin: '50% 50% -16px',
        }
      )
        .fromTo(
          '.hero-anim',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 },
          0.25
        )
        .fromTo(
          lanyardRigRef.current,
          { opacity: 0, y: -50, rotateZ: -5 },
          { opacity: 1, y: 0, rotateZ: 0, duration: 1.3, ease: 'elastic.out(1, 0.62)' },
          0.15
        );

      // 2. Gentle Continuous Pendulum Swing on the Hanging Lanyard Rig
      const pendulumTween = gsap.to(lanyardRigRef.current, {
        rotateZ: 1.8,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: 'top center',
        delay: 1.2,
      });

      // 3. Magnetic "Make a Quote" Button Pull
      const btn = quoteBtnRef.current;
      let onBtnMove;
      let onBtnLeave;
      if (btn) {
        const bx = gsap.quickTo(btn, 'x', { duration: 0.45, ease: 'power3.out' });
        const by = gsap.quickTo(btn, 'y', { duration: 0.45, ease: 'power3.out' });

        onBtnMove = (e) => {
          const rect = btn.getBoundingClientRect();
          bx((e.clientX - (rect.left + rect.width / 2)) * 0.22);
          by((e.clientY - (rect.top + rect.height / 2)) * 0.22);
        };
        onBtnLeave = () => {
          bx(0);
          by(0);
        };

        btn.addEventListener('mousemove', onBtnMove, { passive: true });
        btn.addEventListener('mouseleave', onBtnLeave, { passive: true });
      }

      // 4. Clean 3D Floating, Up/Down Levitation & Sway Motion on ID Card Hover (No cheap glow/glare)
      const card = idCardRef.current;
      const rig = lanyardRigRef.current;
      let onCardEnter;
      let onCardLeave;
      let hoverFloatTween = null;
      let hoverSwayTween = null;

      if (card) {
        onCardEnter = () => {
          pendulumTween.pause();
          hoverFloatTween?.kill();
          hoverSwayTween?.kill();

          // Smooth upward lift + continuous up-and-down levitation
          hoverFloatTween = gsap.fromTo(
            card,
            { y: 0, scale: 1 },
            {
              y: -14,
              scale: 1.035,
              duration: 1.15,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            }
          );

          // Graceful 3D rocking & swinging motion while hovered
          hoverSwayTween = gsap.fromTo(
            rig,
            { rotateZ: -3.2, rotateY: -9, rotateX: 5 },
            {
              rotateZ: 3.2,
              rotateY: 9,
              rotateX: -5,
              duration: 1.85,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
              transformOrigin: 'top center',
            }
          );
        };

        onCardLeave = () => {
          hoverFloatTween?.kill();
          hoverSwayTween?.kill();

          gsap.to(card, {
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: 'elastic.out(1, 0.55)',
          });
          if (rig) {
            gsap.to(rig, {
              rotateZ: 0,
              rotateY: 0,
              rotateX: 0,
              duration: 0.9,
              ease: 'elastic.out(1, 0.5)',
              onComplete: () => pendulumTween.resume(),
            });
          }
        };

        card.addEventListener('mouseenter', onCardEnter, { passive: true });
        card.addEventListener('mouseleave', onCardLeave, { passive: true });
      }

      // 5. Smooth Scroll-Out Parallax
      gsap.to('.hero-scroll-layer', {
        y: -45,
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      return () => {
        if (btn && onBtnMove && onBtnLeave) {
          btn.removeEventListener('mousemove', onBtnMove);
          btn.removeEventListener('mouseleave', onBtnLeave);
        }
        if (card && onCardLeave) {
          if (onCardEnter) card.removeEventListener('mouseenter', onCardEnter);
          card.removeEventListener('mouseleave', onCardLeave);
        }
      };
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative w-full min-h-screen lg:h-screen lg:min-h-[740px] overflow-hidden bg-[#06050c] flex items-center"
    >
      {/* Clean Deep Twilight Atmospheric Backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 72% 40%, rgba(126, 34, 206, 0.24) 0%, rgba(76, 29, 149, 0.14) 36%, rgba(6, 5, 12, 0.98) 76%)',
          }}
        />
        <div className="absolute top-[12%] right-[14%] w-[480px] h-[480px] rounded-full bg-purple-600/18 blur-[140px]" />
        <div className="absolute bottom-[6%] left-[10%] w-[520px] h-[300px] rounded-full bg-indigo-700/14 blur-[140px]" />
      </div>

      {/* Three.js Colorful Micro-Flowers & Delicate Petals */}
      <Hero3DCanvas />

      {/* Cursor-Following Bottom-Center Portrait Reveal (Invisible until cursor hovers) */}
      <div
        ref={revealLayerRef}
        className="absolute inset-0 z-[5] pointer-events-none overflow-hidden"
        style={{
          WebkitMaskImage:
            'radial-gradient(circle 0px at 50% 70%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)',
          maskImage:
            'radial-gradient(circle 0px at 50% 70%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
        }}
        aria-hidden="true"
      >
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[340px] sm:w-[440px] lg:w-[500px] h-[68vh] max-h-[640px] flex items-end justify-center">
          <img
            src={idPhoto}
            alt=""
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 68% 78% at 50% 56%, rgba(0,0,0,1) 35%, rgba(0,0,0,0.6) 65%, rgba(0,0,0,0) 96%)',
              maskImage:
                'radial-gradient(ellipse 68% 78% at 50% 56%, rgba(0,0,0,1) 35%, rgba(0,0,0,0.6) 65%, rgba(0,0,0,0) 96%)',
            }}
            className="w-full h-full object-cover object-top opacity-80"
          />
        </div>
      </div>

      {/* Main Clean 2-Column Hero Container */}
      <div className="hero-scroll-layer relative z-20 max-w-[1600px] w-full mx-auto px-6 sm:px-10 lg:px-16 pt-28 pb-16 lg:py-0 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* ===================================================================
            LEFT SIDE: CLEAN TITLE, SHORT DESCRIPTION & "MAKE A QUOTE" BUTTON
        =================================================================== */}
        <div ref={leftContentRef} className="lg:col-span-7 max-w-2xl">
          <h1
            className="text-4xl sm:text-5xl lg:text-[60px] xl:text-[66px] font-semibold tracking-[-0.025em] text-white leading-[1.22] mb-5"
            style={{ perspective: '900px' }}
          >
            <span className="block" style={{ transformStyle: 'preserve-3d' }}>
              <span className="hero-word-reveal inline-block">Where</span>{' '}
              <span className="hero-word-reveal inline-block">Creativity</span>
            </span>
            <span className="block whitespace-nowrap" style={{ transformStyle: 'preserve-3d' }}>
              <span className="hero-word-reveal inline-block">Meets</span>{' '}
              <span
                ref={animatedWordRef}
                className="inline-flex items-baseline font-bold"
                style={{ perspective: '900px', transformStyle: 'preserve-3d' }}
                aria-label={ANIMATED_WORDS[wordIndex]}
              >
                {ANIMATED_WORDS[wordIndex].split('').map((char, idx) => (
                  <span
                    key={`${wordIndex}-${idx}`}
                    className="hero-3d-char inline-block text-lavender-glow leading-[1.35] py-1.5 will-change-transform"
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </span>
            </span>
          </h1>

          <p className="hero-anim text-base sm:text-lg text-slate-300/85 max-w-xl leading-[1.75] font-normal mb-10">
            I&apos;m <span className="text-white font-medium">Abu Kalam</span>, a Full-Stack
            Software Engineer crafting ultra-fast E-Commerce, SaaS, and Custom Web
            Applications—with signature <span className="text-purple-200">3D &amp; GSAP motion</span>{' '}
            craftsmanship.
          </p>

          <div className="hero-anim flex items-center">
            <a
              ref={quoteBtnRef}
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group inline-flex items-center gap-4 pl-7 pr-2.5 py-2.5 rounded-full bg-gradient-to-r from-purple-600/85 via-fuchsia-600/80 to-indigo-600/85 hover:from-purple-500 hover:to-pink-500 border border-purple-300/40 backdrop-blur-xl text-white text-xs sm:text-sm font-medium tracking-[0.16em] uppercase transition-all duration-300 shadow-[0_0_45px_rgba(168,85,247,0.35)] hover:shadow-[0_0_65px_rgba(232,121,249,0.55)] will-change-transform"
            >
              <span>Make a Quote</span>
              <span className="w-10 h-10 rounded-full bg-white text-[#090714] flex items-center justify-center shadow-lg group-hover:rotate-45 group-hover:scale-105 transition-all duration-300">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          </div>
        </div>

        {/* ===================================================================
            RIGHT SIDE: THEME-MATCHED 3D HANGING ID CARD
        =================================================================== */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end lg:pt-8">
          <div
            ref={lanyardRigRef}
            className="relative flex flex-col items-center origin-top will-change-transform"
            style={{ perspective: '1200px' }}
          >
            {/* Clean Realistic Lanyard Strap & Matte-Molded Sleeve Clip Passing Through Card Slot */}
            <svg
              width="140"
              height="144"
              viewBox="0 0 140 144"
              className="-mt-10 lg:-mt-14 overflow-visible drop-shadow-[0_14px_24px_rgba(0,0,0,0.85)] pointer-events-none select-none z-30"
              aria-hidden="true"
            >
              <defs>
                {/* Subtle Woven Fabric Pattern */}
                <pattern
                  id="wovenFabric"
                  width="5"
                  height="5"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(35)"
                >
                  <line x1="0" y1="0" x2="0" y2="5" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                  <line x1="2.5" y1="0" x2="2.5" y2="5" stroke="rgba(0,0,0,0.32)" strokeWidth="1" />
                </pattern>

                {/* Strap Depth Gradients */}
                <linearGradient id="strapBack" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#120b24" />
                  <stop offset="50%" stopColor="#26174a" />
                  <stop offset="100%" stopColor="#0f091f" />
                </linearGradient>
                <linearGradient id="strapFront" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#191032" />
                  <stop offset="50%" stopColor="#342063" />
                  <stop offset="100%" stopColor="#150d2b" />
                </linearGradient>

                {/* Top Fade Mask */}
                <linearGradient id="ribbonFadeTop" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="white" stopOpacity="0" />
                  <stop offset="28%" stopColor="white" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="white" stopOpacity="1" />
                </linearGradient>
                <mask id="ribbonTopMask">
                  <rect x="0" y="-40" width="140" height="176" fill="url(#ribbonFadeTop)" />
                </mask>

                {/* Matte 3D Molded Clip Shading (Matches website cosmic-violet/slate theme) */}
                <linearGradient id="clipSleeveGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#1b1433" />
                  <stop offset="25%" stopColor="#34285c" />
                  <stop offset="55%" stopColor="#433575" />
                  <stop offset="85%" stopColor="#271d47" />
                  <stop offset="100%" stopColor="#140e26" />
                </linearGradient>
                <linearGradient id="clipTongueGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#18122e" />
                  <stop offset="30%" stopColor="#2f2454" />
                  <stop offset="60%" stopColor="#3c2f69" />
                  <stop offset="100%" stopColor="#140e26" />
                </linearGradient>
                <filter id="strapOverlapShadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="-2" dy="2" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.7" />
                </filter>
              </defs>

              {/* Two Distinct V-Shaped Woven Lanyard Straps ("2 ta fita") */}
              <g mask="url(#ribbonTopMask)">
                {/* Left Strap (Back) */}
                <g>
                  <polygon
                    points="20,-36 44,-36 78,56 56,56"
                    fill="url(#strapBack)"
                    stroke="rgba(192,132,252,0.22)"
                    strokeWidth="0.6"
                  />
                  <polygon
                    points="20,-36 44,-36 78,56 56,56"
                    fill="url(#wovenFabric)"
                  />
                </g>

                {/* Right Strap (Front, overlapping cleanly with cast shadow) */}
                <g filter="url(#strapOverlapShadow)">
                  <polygon
                    points="96,-36 120,-36 84,56 62,56"
                    fill="url(#strapFront)"
                    stroke="rgba(192,132,252,0.26)"
                    strokeWidth="0.6"
                  />
                  <polygon
                    points="96,-36 120,-36 84,56 62,56"
                    fill="url(#wovenFabric)"
                  />
                </g>
              </g>

              {/* 1. Matte-Molded Upper Sleeve Collar */}
              <rect
                x="55"
                y="54"
                width="30"
                height="34"
                rx="4"
                fill="url(#clipSleeveGrad)"
                stroke="rgba(192,132,252,0.28)"
                strokeWidth="0.8"
              />
              {/* Subtle Top Lip Specular Highlight */}
              <line
                x1="57"
                y1="55.5"
                x2="83"
                y2="55.5"
                stroke="rgba(233,213,255,0.35)"
                strokeWidth="0.9"
                strokeLinecap="round"
              />

              {/* 2. Subtle Waist Groove */}
              <rect
                x="57.5"
                y="87"
                width="25"
                height="4"
                rx="1.5"
                fill="#110b22"
                stroke="rgba(192,132,252,0.2)"
                strokeWidth="0.5"
              />

              {/* 3. Tapered Rounded-Paddle Snap Clip Passing Over Top Edge & Into Card Slot */}
              <path
                d="M58 90.5
                   L82 90.5
                   L83 106
                   C83 118, 79 134, 77.5 138.5
                   C76.2 141.5, 63.8 141.5, 62.5 138.5
                   C61 134, 57 118, 57 106 Z"
                fill="url(#clipTongueGrad)"
                stroke="rgba(192,132,252,0.32)"
                strokeWidth="0.8"
              />
              {/* Subtle Center Ridge Highlight on Paddle */}
              <path
                d="M65 94 L65 133"
                stroke="rgba(233,213,255,0.18)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Clean Cosmic-Violet & Brushed-Gold 3D ID Card (Zero Glow/Glare Effects) */}
            <div
              ref={idCardRef}
              className="relative z-10 -mt-8 w-[288px] sm:w-[304px] rounded-[24px] px-5 py-6 sm:px-5 sm:py-7 bg-gradient-to-br from-[#161028] via-[#0d091a] to-[#070510] border border-purple-300/25 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.88)] overflow-hidden cursor-grab active:cursor-grabbing will-change-transform"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Top Slot Punch */}
              <div className="relative z-10 w-12 h-2.5 rounded-full bg-[#06050c] border border-purple-300/25 mx-auto -mt-2 mb-6 shadow-inner" />

              {/* Circular Lavender-Gold Metallic Bezel Portrait (Clean, No Glow) */}
              <div
                className="relative z-10 w-28 h-28 sm:w-30 sm:h-30 mx-auto mb-5"
                style={{ transform: 'translateZ(34px)' }}
              >
                <div className="relative w-full h-full rounded-full p-[3px] bg-gradient-to-tr from-[#e2c275] via-[#c084fc] to-[#f472b6] shadow-xl">
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#120b24] ring-2 ring-[#0b0718]">
                    <img
                      src={idPhoto}
                      alt="Abu Kalam — Full-Stack Software Engineer"
                      className="w-full h-full object-cover object-top scale-105"
                    />
                  </div>
                </div>
              </div>

              {/* Name, Title & Location (3D Z-Depth) */}
              <div
                className="relative z-10 text-center mb-6"
                style={{ transform: 'translateZ(24px)' }}
              >
                <h2 className="text-[22px] font-bold text-white tracking-tight">Abu Kalam</h2>
                <p className="text-[10px] font-mono tracking-[0.18em] uppercase text-lavender-glow font-semibold mt-1">
                  FULL-STACK SOFTWARE ENGINEER
                </p>
                <div className="inline-flex items-center justify-center gap-1.5 text-xs text-purple-200/75 mt-1.5">
                  <MapPin className="w-3.5 h-3.5 text-pink-400" />
                  <span>Dhaka, Bangladesh</span>
                </div>
              </div>

              {/* Clean Borderless Contact Info (Left) & WhatsApp QR Code (Right) */}
              <div className="relative z-10 pt-5 border-t border-purple-300/10 flex items-center justify-between gap-2.5">
                {/* Left: Phone, Email, GitHub */}
                <div className="space-y-2.5 text-[10.5px] font-mono min-w-0 flex-1">
                  <a
                    href="tel:+8801768037870"
                    className="flex items-center gap-2.5 text-slate-200 hover:text-white transition truncate"
                    title="Call / WhatsApp / Telegram: 01768037870"
                  >
                    <Phone className="w-3.5 h-3.5 text-purple-300 shrink-0" />
                    <span className="truncate">01768037870</span>
                  </a>

                  <a
                    href="mailto:akwebdev69@gmail.com"
                    className="flex items-center gap-2.5 text-slate-200 hover:text-white transition truncate"
                  >
                    <Mail className="w-3.5 h-3.5 text-pink-300 shrink-0" />
                    <span className="truncate">akwebdev69@gmail.com</span>
                  </a>

                  <a
                    href="https://github.com/akweb69"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 text-slate-200 hover:text-white transition truncate"
                  >
                    <Github className="w-3.5 h-3.5 text-indigo-300 shrink-0" />
                    <span className="truncate">github.com/akweb69</span>
                  </a>
                </div>

                {/* Right: WhatsApp QR Code ("SCAN TO CHAT") */}
                <a
                  href="https://wa.me/8801768037870"
                  target="_blank"
                  rel="noreferrer"
                  title="Scan or click to chat on WhatsApp (01768037870)"
                  className="shrink-0 group text-center"
                >
                  <div className="w-14 h-14 bg-white rounded-lg p-1 flex items-center justify-center">
                    <img
                      src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=https://wa.me/8801768037870"
                      alt="WhatsApp QR Code"
                      className="w-full h-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="text-[7px] font-mono tracking-[0.14em] uppercase text-purple-200/75 mt-1.5 group-hover:text-emerald-300 transition">
                    SCAN TO CHAT
                  </div>
                </a>
              </div>

              {/* Bottom ID Footer Strip */}
              <div className="relative z-10 mt-5 pt-3.5 border-t border-purple-300/10 flex items-center justify-between text-[10px] font-mono tracking-[0.2em] text-purple-200/55 uppercase">
                <span>ID // AK-2026</span>
                <span className="inline-flex items-center gap-1.5 text-[#e2c275]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  VERIFIED
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-Left: Minimal Scroll Indicator */}
      <a
        href="#process"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector('#process')?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="hidden sm:inline-flex items-center gap-3.5 absolute bottom-8 left-6 sm:left-10 lg:left-16 z-20 group"
      >
        <span className="relative w-5 h-8 rounded-full border border-purple-300/35 flex items-start justify-center p-1 group-hover:border-purple-300/80 transition-colors">
          <span className="w-1 h-2 rounded-full bg-purple-300 animate-bounce" />
        </span>
        <span className="text-[10px] font-mono tracking-[0.34em] uppercase text-white/60 group-hover:text-white transition-colors">
          SCROLL TO EXPLORE
        </span>
      </a>
    </section>
  );
}
