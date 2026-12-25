import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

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
      duration: 0.45,
      ease: 'power2.inOut',
      onComplete: () => onComplete?.(),
    });
  };

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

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

      // Minimal 1px progress line
      tl.to(
        progressBarRef.current,
        {
          scaleX: 1,
          duration: 5.8,
          ease: 'none',
        },
        0
      );

      // SCENE 1 (0.0s - 1.9s): Clean 3D Editorial Name + Location
      tl.fromTo(
        '.intro-char',
        { y: 36, z: -50, rotateX: -80, opacity: 0 },
        {
          y: 0,
          z: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.04,
          ease: 'power3.out',
          transformOrigin: '50% 50% -22px',
        },
        0.15
      )
        .fromTo(
          '.intro-sub-1',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
          0.65
        )
        .to(
          '.intro-scene-1',
          {
            y: -24,
            rotateX: 28,
            opacity: 0,
            duration: 0.5,
            ease: 'power2.in',
          },
          1.95
        );

      // SCENE 2 (2.2s - 3.9s): Clean Borderless Designations
      tl.fromTo(
        '.intro-role-line',
        { y: 28, z: -30, rotateX: -45, opacity: 0 },
        {
          y: 0,
          z: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.16,
          ease: 'power3.out',
          transformOrigin: '50% 50% -18px',
        },
        2.25
      ).to(
        '.intro-scene-2',
        {
          y: -24,
          rotateX: 25,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.in',
        },
        3.9
      );

      // SCENE 3 (4.1s - 5.6s): Minimalist Hairline Contact & GitHub Strip
      tl.fromTo(
        '.intro-contact-col',
        { y: 22, rotateX: -35, opacity: 0 },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power3.out',
          transformOrigin: '50% 50% -14px',
        },
        4.15
      );

      // SCENE 4 (5.6s - 6.2s): Clean Fade-Out Into Main Portfolio
      tl.to(
        overlay,
        {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.inOut',
        },
        5.65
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
      className="fixed inset-0 z-[100] w-screen h-screen overflow-hidden bg-[#06050c] flex flex-col items-center justify-center px-6 select-none"
      style={{ perspective: '1100px' }}
    >
      {/* Subtle Single Atmospheric Backdrop */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(126, 34, 206, 0.14) 0%, rgba(6, 5, 12, 0.98) 68%)',
        }}
      />

      {/* Minimal Top-Right Skip Link */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute top-7 right-7 sm:right-12 z-30 text-[11px] font-mono tracking-[0.26em] uppercase text-white/45 hover:text-white transition-colors"
      >
        Skip →
      </button>

      {/* Center Editorial 3D Stage */}
      <div
        className="relative w-full max-w-4xl h-[260px] flex items-center justify-center text-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* SCENE 1: Name & Location */}
        <div
          className="intro-scene-1 absolute inset-0 flex flex-col items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <h1
            className="text-5xl sm:text-7xl lg:text-[84px] font-bold tracking-[0.08em] uppercase flex flex-wrap justify-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {'ABU KALAM'.split('').map((ch, idx) => (
              <span
                key={idx}
                className="intro-char inline-block text-lavender-glow leading-[1.25] py-1 will-change-transform"
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </h1>

          <p className="intro-sub-1 mt-3 text-xs sm:text-sm font-mono tracking-[0.34em] uppercase text-slate-300/75">
            Dhaka, Bangladesh
          </p>
        </div>

        {/* SCENE 2: Clean Borderless Designations */}
        <div
          className="intro-scene-2 absolute inset-0 flex flex-col items-center justify-center gap-4"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <h2 className="intro-role-line opacity-0 text-3xl sm:text-5xl lg:text-[52px] font-semibold tracking-tight text-white">
            Full-Stack Software Engineer
          </h2>

          <div className="intro-role-line opacity-0 w-16 h-[1px] bg-gradient-to-r from-transparent via-purple-400/60 to-transparent" />

          <p className="intro-role-line opacity-0 text-xs sm:text-sm font-mono tracking-[0.24em] uppercase text-purple-200/80">
            E-Commerce &amp; SaaS Architect &nbsp;•&nbsp; Three.js 3D &amp; GSAP Motion
          </p>
        </div>

        {/* SCENE 3: Minimalist Hairline Contact & GitHub Row */}
        <div
          className="intro-scene-3 absolute inset-0 flex flex-col items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-white/10 w-full max-w-2xl">
            <div className="intro-contact-col opacity-0 sm:px-6 flex flex-col items-center gap-1.5">
              <span className="text-[10px] font-mono tracking-[0.28em] uppercase text-purple-300/65">
                Phone / WhatsApp
              </span>
              <span className="text-sm sm:text-base font-mono text-white">01768037870</span>
            </div>

            <div className="intro-contact-col opacity-0 sm:px-6 flex flex-col items-center gap-1.5">
              <span className="text-[10px] font-mono tracking-[0.28em] uppercase text-purple-300/65">
                Email
              </span>
              <span className="text-sm sm:text-base font-mono text-white">
                akwebdev69@gmail.com
              </span>
            </div>

            <div className="intro-contact-col opacity-0 sm:px-6 flex flex-col items-center gap-1.5">
              <span className="text-[10px] font-mono tracking-[0.28em] uppercase text-purple-300/65">
                GitHub
              </span>
              <span className="text-sm sm:text-base font-mono text-white">
                github.com/akweb69
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Ultra-Thin Bottom Progress Line */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-40">
        <div className="h-[1px] w-full bg-white/10 overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full w-full bg-gradient-to-r from-purple-400 via-pink-400 to-purple-300 origin-left scale-x-0"
          />
        </div>
      </div>
    </div>
  );
}
