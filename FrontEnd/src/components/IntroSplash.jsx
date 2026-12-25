import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { MapPin, Phone, Mail, Github, Sparkles, ArrowRight } from 'lucide-react';

const DESIGNATIONS = [
  'Full-Stack Software Engineer',
  'E-Commerce & SaaS Architect',
  'Three.js 3D & GSAP Specialist',
];

export default function IntroSplash({ onComplete }) {
  const overlayRef = useRef(null);
  const progressBarRef = useRef(null);
  const tlRef = useRef(null);
  const [dismissed, setDismissed] = useState(false);

  const handleSkip = () => {
    if (dismissed) return;
    setDismissed(true);
    if (tlRef.current) {
      tlRef.current.kill();
    }
    gsap.to(overlayRef.current, {
      opacity: 0,
      scale: 1.04,
      duration: 0.55,
      ease: 'power3.inOut',
      onComplete: () => onComplete?.(),
    });
  };

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    // Lock background scroll during the cinematic intro
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDismissed(true);
          onComplete?.();
        },
      });
      tlRef.current = tl;

      // Progress bar spans the full ~6.5s intro
      tl.to(
        progressBarRef.current,
        {
          scaleX: 1,
          duration: 6.1,
          ease: 'none',
        },
        0
      );

      // SCENE 1 (0.0s - 1.8s): 3D Per-Character Name Reveal + Location
      tl.fromTo(
        '.intro-char',
        { y: 42, z: -60, rotateX: -85, opacity: 0 },
        {
          y: 0,
          z: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.045,
          ease: 'back.out(1.4)',
          transformOrigin: '50% 50% -24px',
        },
        0.15
      )
        .fromTo(
          '.intro-location',
          { y: 18, opacity: 0, scale: 0.92 },
          { y: 0, opacity: 1, scale: 1, duration: 0.65, ease: 'power3.out' },
          0.75
        )
        // Fade/flip Scene 1 out cleanly
        .to(
          '.intro-scene-1',
          {
            y: -30,
            rotateX: 35,
            opacity: 0,
            duration: 0.55,
            ease: 'power2.in',
          },
          1.95
        );

      // SCENE 2 (2.2s - 4.1s): 3D Designations Cascade
      tl.fromTo(
        '.intro-role-pill',
        { y: 36, z: -40, rotateX: -55, opacity: 0 },
        {
          y: 0,
          z: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.22,
          ease: 'back.out(1.3)',
          transformOrigin: '50% 50% -20px',
        },
        2.3
      ).to(
        '.intro-scene-2',
        {
          y: -28,
          rotateX: 30,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.in',
        },
        4.05
      );

      // SCENE 3 (4.3s - 5.9s): Direct Contact & GitHub 3D Card Reveal
      tl.fromTo(
        '.intro-contact-item',
        { y: 28, z: -35, rotateX: -45, opacity: 0 },
        {
          y: 0,
          z: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.14,
          ease: 'power3.out',
          transformOrigin: '50% 50% -18px',
        },
        4.35
      );

      // SCENE 4 (5.9s - 6.6s): Smooth 3D Curtain Zoom-Out Into Main Portfolio
      tl.to(
        overlay,
        {
          opacity: 0,
          scale: 1.06,
          duration: 0.7,
          ease: 'power3.inOut',
        },
        5.95
      );
    }, overlayRef);

    return () => {
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, [onComplete]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] w-screen h-screen overflow-hidden bg-[#05040b] flex flex-col items-center justify-center px-6 select-none"
      style={{ perspective: '1100px' }}
    >
      {/* Atmospheric Volumetric Glows */}
      <div className="absolute top-1/4 left-1/3 w-[520px] h-[520px] rounded-full bg-purple-600/20 blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-[460px] h-[460px] rounded-full bg-fuchsia-500/15 blur-[150px] pointer-events-none" />

      {/* Top-Right Skip Intro Button */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute top-6 right-6 sm:top-8 sm:right-10 z-30 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-purple-300/25 text-[11px] font-mono tracking-[0.2em] uppercase text-purple-200/80 hover:text-white transition"
      >
        <span>Skip Intro</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>

      {/* Center 3D Stage */}
      <div
        className="relative w-full max-w-4xl h-[340px] flex items-center justify-center text-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* SCENE 1: 3D Name & Location */}
        <div
          className="intro-scene-1 absolute inset-0 flex flex-col items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <p className="intro-location text-[11px] font-mono tracking-[0.38em] uppercase text-purple-300/80 mb-4">
            PORTFOLIO EXPERIENCE // 2026
          </p>

          <h1
            className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-[0.06em] uppercase flex flex-wrap justify-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {'ABU KALAM'.split('').map((ch, idx) => (
              <span
                key={idx}
                className="intro-char inline-block text-lavender-glow leading-[1.3] py-1 will-change-transform"
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </h1>

          <div className="intro-location mt-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-purple-300/25 text-xs sm:text-sm font-mono text-purple-200">
            <MapPin className="w-3.5 h-3.5 text-pink-400" />
            <span>Dhaka, Bangladesh</span>
          </div>
        </div>

        {/* SCENE 2: 3D Designations Showcase */}
        <div
          className="intro-scene-2 absolute inset-0 flex flex-col items-center justify-center gap-4"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="intro-role-pill opacity-0 inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.32em] uppercase text-purple-300/75 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-purple-300" />
            <span>CORE EXPERTISE &amp; ROLES</span>
          </div>

          {DESIGNATIONS.map((role, idx) => (
            <div
              key={role}
              className={`intro-role-pill opacity-0 px-7 py-3 rounded-2xl border backdrop-blur-xl text-lg sm:text-2xl lg:text-3xl font-semibold tracking-tight ${
                idx === 0
                  ? 'bg-purple-500/15 border-purple-300/45 text-white shadow-[0_0_40px_rgba(168,85,247,0.28)]'
                  : idx === 1
                  ? 'bg-white/[0.04] border-white/15 text-purple-100'
                  : 'bg-fuchsia-500/12 border-pink-300/35 text-lavender-glow font-bold'
              }`}
            >
              {role}
            </div>
          ))}
        </div>

        {/* SCENE 3: Direct Contact & GitHub Coordinates */}
        <div
          className="intro-scene-3 absolute inset-0 flex flex-col items-center justify-center gap-4"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <p className="intro-contact-item opacity-0 text-[11px] font-mono tracking-[0.34em] uppercase text-purple-300/80 mb-1">
            DIRECT CHANNELS
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-3xl">
            <div className="intro-contact-item opacity-0 p-5 rounded-2xl cinematic-card border border-purple-300/25 flex flex-col items-center gap-2">
              <Phone className="w-5 h-5 text-purple-300" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
                CALL / WHATSAPP / TELEGRAM
              </span>
              <span className="text-sm font-mono font-semibold text-white">01768037870</span>
            </div>

            <div className="intro-contact-item opacity-0 p-5 rounded-2xl cinematic-card border border-pink-300/25 flex flex-col items-center gap-2">
              <Mail className="w-5 h-5 text-pink-300" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
                DIRECT EMAIL
              </span>
              <span className="text-sm font-mono font-semibold text-white">
                akwebdev69@gmail.com
              </span>
            </div>

            <div className="intro-contact-item opacity-0 p-5 rounded-2xl cinematic-card border border-indigo-300/25 flex flex-col items-center gap-2">
              <Github className="w-5 h-5 text-indigo-300" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
                GITHUB REPOSITORY
              </span>
              <span className="text-sm font-mono font-semibold text-white">
                github.com/akweb69
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Progress Bar */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-56 sm:w-72">
        <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full w-full bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-300 origin-left scale-x-0"
          />
        </div>
        <p className="text-[9px] font-mono tracking-[0.3em] uppercase text-center text-white/40 mt-2.5">
          ENTERING PORTFOLIO EXPERIENCE
        </p>
      </div>
    </div>
  );
}
