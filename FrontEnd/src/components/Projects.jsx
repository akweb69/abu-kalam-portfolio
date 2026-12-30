import React, { useState, useEffect, useRef, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import {
  ArrowUpRight,
  ChevronRight,
  ChevronDown,
  Layers,
  LayoutGrid,
  Github,
  X,
  Lock,
  TrendingUp,
  Send,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { fetchProjects, fallbackProjects, sendMessage } from '../services/api';

gsap.registerPlugin(ScrollTrigger);

const GITHUB_URL = 'https://github.com/akweb69';
const FALLBACK_IMG =
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80&fm=webp';
const PAGE_SIZE = 12;

function pad2(n) {
  return String(n).padStart(2, '0');
}

function BrowserPreviewFrame({ project, compact = false }) {
  const displayDomain = useMemo(() => {
    if (project.liveUrl) {
      try {
        return new URL(project.liveUrl).hostname.replace(/^www\./, '');
      } catch {
        return project.liveUrl;
      }
    }
    return `${project.category?.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'app'}.abukalam.dev`;
  }, [project.liveUrl, project.category]);

  return (
    <div className="group/preview overflow-hidden rounded-2xl border border-purple-400/20 bg-[#0b0a14] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.75)] transition-transform duration-500 ease-out group-hover:-translate-y-1">
      {/* Browser Chrome */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#141324] px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/60" />
        </div>
        <div className="flex items-center gap-1.5 rounded-md bg-black/40 px-3 py-0.5 font-mono text-[10px] text-slate-300/80 max-w-[65%] truncate">
          <Lock className="h-2.5 w-2.5 shrink-0 text-emerald-400" />
          <span className="truncate">{displayDomain}</span>
        </div>
        <div className="w-8" />
      </div>

      {/* Real Project Visual */}
      <div
        className={`relative w-full overflow-hidden bg-[#0e0c1a] ${
          compact ? 'aspect-[16/10]' : 'aspect-[16/10] lg:aspect-[16/10]'
        }`}
      >
        <img
          src={project.imageUrl || FALLBACK_IMG}
          alt={project.title}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            if (e.currentTarget.src !== FALLBACK_IMG) {
              e.currentTarget.src = FALLBACK_IMG;
            }
          }}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090812]/80 via-transparent to-[#090812]/20" />
        <div className="absolute inset-0 bg-gradient-to-tr from-violet-600/20 via-transparent to-fuchsia-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {project.metrics && (
          <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-[#090812]/80 px-3 py-1 backdrop-blur-md text-[10px] font-mono text-emerald-300">
            <TrendingUp className="h-3 w-3 shrink-0" />
            <span>{project.metrics.split('•')[0].trim()}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  // Instant render from cache + live sync with MongoDB Atlas / Admin Panel (/api/projects)
  const [projects, setProjects] = useState(fallbackProjects);
  const [viewMode, setViewMode] = useState('stacked'); // 'stacked' | 'grid'
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [activeProject, setActiveProject] = useState(null);
  const [showInquiryForm, setShowInquiryForm] = useState(false);

  const [inquiryData, setInquiryData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    budget: '$3,000 - $8,000',
    timeline: '1 - 2 Months',
    message: '',
  });
  const [submitStatus, setSubmitStatus] = useState({
    loading: false,
    success: null,
    message: '',
  });

  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const headerRef = useRef(null);
  const cardRefs = useRef([]);
  const surfaceRefs = useRef([]);
  const dimRefs = useRef([]);

  // Fetch real projects added in the Admin Panel
  useEffect(() => {
    let mounted = true;
    fetchProjects().then((data) => {
      if (mounted && Array.isArray(data) && data.length > 0) {
        setProjects(data);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const visibleProjects = useMemo(
    () => projects.slice(0, visibleCount),
    [projects, visibleCount]
  );

  // Premium 3D Animated Aurora Silk Shader + Architectural Wireframe Background (locked 100vw x 100vh)
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
    camera.position.set(0, 1.4, 14);

    // 1. Flowing 3D GLSL Aurora Silk Ribbon Plane
    const ribbonGeo = new THREE.PlaneGeometry(36, 22, 96, 56);
    const ribbonUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    };

    const ribbonMat = new THREE.ShaderMaterial({
      uniforms: ribbonUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      vertexShader: `
        uniform float uTime;
        uniform vec2 uMouse;
        varying vec2 vUv;
        varying float vElevation;

        void main() {
          vUv = uv;
          vec3 pos = position;
          float wave1 = sin(pos.x * 0.28 + uTime * 0.45) * cos(pos.y * 0.32 + uTime * 0.35) * 1.35;
          float wave2 = sin(pos.x * 0.55 - uTime * 0.3 + pos.y * 0.22) * 0.55;
          float mouseRipple = sin(length(pos.xy - uMouse * 5.0) * 0.4 - uTime * 1.1) * 0.22;
          pos.z += wave1 + wave2 + mouseRipple;
          vElevation = pos.z;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying float vElevation;

        void main() {
          float crest = smoothstep(-1.4, 1.8, vElevation);
          vec3 deepObsidian = vec3(0.024, 0.02, 0.055);
          vec3 royalViolet = vec3(0.38, 0.14, 0.78);
          vec3 electricLavender = vec3(0.68, 0.36, 0.98);
          vec3 coolIndigo = vec3(0.18, 0.35, 0.85);

          vec3 col = mix(deepObsidian, royalViolet, crest * 0.75);
          col = mix(col, electricLavender, smoothstep(0.55, 1.0, crest) * 0.6);
          col = mix(col, coolIndigo, smoothstep(0.2, 0.9, vUv.x) * 0.22);

          // Soft edge vignette so the 3D ribbon melts into #06050c seamlessly
          float edgeX = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
          float edgeY = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.75, vUv.y);
          float alpha = edgeX * edgeY * (0.22 + crest * 0.38);

          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
    ribbonMesh.rotation.x = -0.68;
    ribbonMesh.position.set(0, -1.2, -3);
    scene.add(ribbonMesh);

    // 2. Subtle Architectural 3D Wireframe TorusKnot in deep backdrop
    const knotGeo = new THREE.TorusKnotGeometry(3.4, 0.85, 120, 18);
    const knotMat = new THREE.MeshBasicMaterial({
      color: '#8b5cf6',
      wireframe: true,
      transparent: true,
      opacity: 0.06,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    knotMesh.position.set(4.5, 0.8, -6.5);
    scene.add(knotMesh);

    // 3. Delicate Depth Starfield (very fine, non-noisy)
    const starCount = 160;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 36;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 16 - 4;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.05,
      color: '#e9d5ff',
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const setSize = () => {
      const w = section.clientWidth || window.innerWidth;
      const h = section.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    setSize();

    const ro = new ResizeObserver(setSize);
    ro.observe(section);

    let targetX = 0;
    let targetY = 0;
    const onPointerMove = (e) => {
      const rect = section.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let isVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    io.observe(section);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      ribbonUniforms.uTime.value = t;
      ribbonUniforms.uMouse.value.lerp(new THREE.Vector2(targetX, -targetY), 0.05);

      knotMesh.rotation.x = t * 0.06;
      knotMesh.rotation.y = t * 0.09;
      stars.rotation.y = t * 0.012;

      camera.position.x += (targetX * 0.85 - camera.position.x) * 0.035;
      camera.position.y += (1.4 - targetY * 0.5 - camera.position.y) * 0.035;
      camera.lookAt(0, -0.3, -3);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      ribbonGeo.dispose();
      ribbonMat.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
    };
  }, []);

  // GSAP Header Choreography (on section enter)
  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    if (!section || !header) return;

    const ctx = gsap.context(() => {
      const hTl = gsap.timeline({ paused: true });
      hTl.fromTo(
        header.children,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.1, ease: 'power3.out' }
      );

      ScrollTrigger.create({
        trigger: section,
        start: 'top 80%',
        end: 'bottom 20%',
        onEnter: () => hTl.restart(true),
        onEnterBack: () => hTl.restart(true),
      });

      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        onLeave: () => hTl.pause(0),
        onLeaveBack: () => hTl.pause(0),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // GSAP ScrollTrigger inside internal scrollContainerRef for Stacked & Grid cards
  useEffect(() => {
    const scroller = scrollContainerRef.current;
    if (!scroller) return;

    // Reset internal scroll to top cleanly when switching viewMode
    scroller.scrollTo({ top: 0, behavior: 'auto' });

    const ctx = gsap.context(() => {
      cardRefs.current.forEach((cardEl, i) => {
        const surface = surfaceRefs.current[i];
        const dimOverlay = dimRefs.current[i];
        const nextCard = cardRefs.current[i + 1];
        if (!cardEl || !surface) return;

        // Card entrance inside internal scroller
        gsap.fromTo(
          surface,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              scroller,
              trigger: cardEl,
              start: 'top 92%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Sticky stack depth scale & dim in Stacked view
        if (viewMode === 'stacked' && nextCard && dimOverlay) {
          gsap.fromTo(
            surface,
            { scale: 1, y: 0 },
            {
              scale: 0.945,
              y: -8,
              ease: 'none',
              scrollTrigger: {
                scroller,
                trigger: nextCard,
                start: 'top 85%',
                end: 'top 15%',
                scrub: 0.5,
              },
            }
          );

          gsap.fromTo(
            dimOverlay,
            { opacity: 0 },
            {
              opacity: 0.28,
              ease: 'none',
              scrollTrigger: {
                scroller,
                trigger: nextCard,
                start: 'top 85%',
                end: 'top 15%',
                scrub: 0.5,
              },
            }
          );
        } else {
          gsap.set(surface, { scale: 1, y: 0 });
          if (dimOverlay) gsap.set(dimOverlay, { opacity: 0 });
        }
      });
    }, scrollContainerRef);

    return () => ctx.revert();
  }, [viewMode, visibleProjects.length]);

  const openProjectModal = (project, openFormDirectly = false) => {
    setActiveProject(project);
    setShowInquiryForm(openFormDirectly);
    setSubmitStatus({ loading: false, success: null, message: '' });
    setInquiryData((prev) => ({
      ...prev,
      message: `Hi Abu Kalam, I explored your "${project.title}" (${project.category}) project and would like to request a live demo / build a similar solution for my business.`,
    }));
  };

  const closeProjectModal = () => {
    setActiveProject(null);
    setShowInquiryForm(false);
    setSubmitStatus({ loading: false, success: null, message: '' });
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    if (!activeProject) return;

    setSubmitStatus({ loading: true, success: null, message: '' });
    try {
      const payload = {
        ...inquiryData,
        projectTitle: activeProject.title,
        projectCategory: activeProject.category,
        subject: `Live Link / Project Inquiry: ${activeProject.title} (${activeProject.category})`,
      };
      const res = await sendMessage(payload);
      if (res.success) {
        setSubmitStatus({
          loading: false,
          success: true,
          message:
            'Your project inquiry has been saved to MongoDB Atlas! Abu Kalam will reach out with the live access & proposal shortly.',
        });
        setInquiryData({
          name: '',
          email: '',
          phone: '',
          company: '',
          budget: '$3,000 - $8,000',
          timeline: '1 - 2 Months',
          message: '',
        });
      } else {
        setSubmitStatus({
          loading: false,
          success: false,
          message: res.message || 'Could not submit inquiry. Please try again.',
        });
      }
    } catch {
      setSubmitStatus({
        loading: false,
        success: false,
        message: 'Unable to reach backend server. Please check connection.',
      });
    }
  };

  useEffect(() => {
    if (!activeProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeProjectModal();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-[#06050c] flex flex-col pt-20 sm:pt-24 pb-4"
    >
      {/* Premium Bounded 3D Animated Background (Exact 100vw x 100vh) */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <canvas ref={canvasRef} className="h-full w-full block" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 55% at 50% 45%, rgba(109, 40, 217, 0.14) 0%, rgba(6, 5, 12, 0.4) 65%, #06050c 100%)',
          }}
        />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#06050c] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#06050c] to-transparent" />
      </div>

      {/* Section Header: Title, Subtitle, Short Description + Stacked/Grid Toggle */}
      <div className="relative z-10 w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 shrink-0 pb-4 sm:pb-6">
        <div
          ref={headerRef}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4"
        >
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-1.5">
              <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(167,139,250,0.9)]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-violet-300">
                05. Selected Projects
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white leading-[1.1]">
              Full-Stack Products &amp;{' '}
              <span className="text-lavender-glow">Web Platforms</span>
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-300/80 max-w-2xl leading-relaxed">
              Real production builds powered by the MERN stack, scalable APIs, and interactive 3D motion—scroll inside to explore.
            </p>
          </div>

          {/* Segmented Stacked / Grid View Toggle */}
          <div
            className="self-start lg:self-end inline-flex items-center rounded-xl border border-purple-500/25 bg-[#121120]/90 backdrop-blur-md p-1 shrink-0"
            role="group"
            aria-label="Layout Mode"
          >
            <button
              type="button"
              onClick={() => setViewMode('stacked')}
              aria-pressed={viewMode === 'stacked'}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                viewMode === 'stacked'
                  ? 'bg-violet-600 text-white shadow-[0_0_18px_rgba(124,58,237,0.45)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Stacked</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-violet-600 text-white shadow-[0_0_18px_rgba(124,58,237,0.45)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Grid</span>
            </button>
          </div>
        </div>
      </div>

      {/* Internal Scrollable Viewport (Locked inside 100vh section) */}
      <div
        ref={scrollContainerRef}
        data-lenis-prevent
        className="relative z-10 flex-1 min-h-0 w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 overflow-y-auto overflow-x-hidden pr-2 sm:pr-4 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-purple-500/30 hover:[&::-webkit-scrollbar-thumb]:bg-purple-400/50"
      >
        {viewMode === 'stacked' ? (
          <div className="relative flex flex-col gap-6 sm:gap-10 pb-12 pt-2">
            {visibleProjects.map((project, idx) => {
              const topOffset = 8 + (idx % 5) * 14;
              return (
                <div
                  key={project._id || project.order || idx}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  style={{
                    top: `${topOffset}px`,
                    zIndex: idx + 1,
                  }}
                  className="sticky will-change-transform origin-top"
                >
                  <article
                    ref={(el) => {
                      surfaceRefs.current[idx] = el;
                    }}
                    className="group relative bg-[#11111c]/95 backdrop-blur-xl border border-purple-500/20 hover:border-purple-400/45 rounded-3xl overflow-hidden shadow-[0_28px_65px_-20px_rgba(0,0,0,0.8),0_0_0_1px_rgba(168,85,247,0.08)] transition-colors duration-300"
                  >
                    {/* Scroll-linked dimming overlay */}
                    <div
                      ref={(el) => {
                        dimRefs.current[idx] = el;
                      }}
                      className="absolute inset-0 rounded-3xl bg-[#07060d] opacity-0 pointer-events-none z-20 will-change-[opacity]"
                      aria-hidden="true"
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]">
                      {/* Left Column: Browser-Framed Real Project Preview */}
                      <div className="p-4 sm:p-6 lg:p-8 bg-[#0c0b16]/80 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-purple-500/15">
                        <button
                          type="button"
                          onClick={() => openProjectModal(project, false)}
                          className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-2xl cursor-pointer"
                          aria-label={`Open Case Study for ${project.title}`}
                        >
                          <BrowserPreviewFrame project={project} />
                        </button>
                      </div>

                      {/* Right Column: Project Details */}
                      <div className="p-5 sm:p-7 lg:p-9 flex flex-col justify-between gap-5">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <span className="font-mono text-xs font-semibold text-violet-400">
                                {pad2(idx + 1)} / {pad2(projects.length)}
                              </span>
                              <span className="text-slate-700">•</span>
                              <span className="font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-full border border-violet-500/25 bg-violet-500/10 text-violet-300">
                                {project.category}
                              </span>
                            </div>
                            <span className="font-mono text-xs text-slate-500">
                              {project.year || '2026'}
                            </span>
                          </div>

                          <h3 className="mt-3.5 text-xl sm:text-2xl lg:text-[26px] font-extrabold tracking-tight text-white leading-snug">
                            {project.title}
                          </h3>

                          {project.client && (
                            <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.18em] text-purple-300/75">
                              Client: {project.client}
                            </p>
                          )}

                          <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-400 line-clamp-3">
                            {project.description}
                          </p>

                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {project.tags?.slice(0, 6).map((tech, tIdx) => (
                              <span
                                key={tIdx}
                                className="font-mono text-[10.5px] font-medium rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-slate-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-purple-500/15">
                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-violet-700"
                            >
                              <span>Live Site</span>
                              <ArrowUpRight className="h-4 w-4" />
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() => openProjectModal(project, true)}
                              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-violet-700 cursor-pointer"
                            >
                              <Sparkles className="h-3.5 w-3.5" />
                              <span>Request Live Demo</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => openProjectModal(project, false)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-purple-500/25 bg-white/[0.03] px-4 py-2 text-xs sm:text-sm font-semibold text-slate-200 transition-colors hover:border-violet-400/50 hover:text-violet-300 cursor-pointer"
                          >
                            <span>Case Study</span>
                            <ChevronRight className="h-4 w-4" />
                          </button>

                          <a
                            href={project.githubUrl || GITHUB_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-xl border border-purple-500/20 text-slate-300 transition-colors hover:border-violet-400/50 hover:text-violet-300"
                            aria-label={`GitHub repository for ${project.title}`}
                            title="View on GitHub"
                          >
                            <Github className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        ) : (
          /* Clean Responsive Grid View inside 100vh scroller */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-12 pt-2">
            {visibleProjects.map((project, idx) => (
              <div
                key={project._id || project.order || idx}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
              >
                <article
                  ref={(el) => {
                    surfaceRefs.current[idx] = el;
                  }}
                  className="group relative h-full bg-[#11111c]/95 backdrop-blur-xl border border-purple-500/20 hover:border-purple-400/45 rounded-2xl p-5 flex flex-col justify-between shadow-[0_20px_50px_-20px_rgba(0,0,0,0.75)] transition-colors duration-300"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => openProjectModal(project, false)}
                      className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-2xl cursor-pointer"
                      aria-label={`Open Case Study for ${project.title}`}
                    >
                      <BrowserPreviewFrame project={project} compact />
                    </button>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] font-medium px-2.5 py-0.5 rounded-full border border-violet-500/25 bg-violet-500/10 text-violet-300">
                        {project.category}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {pad2(idx + 1)} • {project.year || '2026'}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold tracking-tight text-white line-clamp-2">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400 line-clamp-2">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags?.slice(0, 4).map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="font-mono text-[10px] font-medium rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 pt-3.5 border-t border-purple-500/15">
                    <div className="flex items-center gap-2">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-violet-700"
                        >
                          <span>Live Site</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openProjectModal(project, true)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-violet-700 cursor-pointer"
                        >
                          <Sparkles className="h-3 w-3" />
                          <span>Live Demo</span>
                        </button>
                      )}

                      <a
                        href={project.githubUrl || GITHUB_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-purple-500/20 text-slate-300 transition-colors hover:border-violet-400/50 hover:text-violet-300"
                        aria-label={`GitHub repository for ${project.title}`}
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => openProjectModal(project, false)}
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:bg-white/5 hover:text-white cursor-pointer"
                    >
                      <span>Case Study</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              </div>
            ))}
          </div>
        )}

        {/* Load More Control inside internal scroller */}
        {visibleCount < projects.length && (
          <div className="pb-10 flex items-center justify-center">
            <button
              type="button"
              onClick={() =>
                setVisibleCount((prev) =>
                  Math.min(prev + PAGE_SIZE, projects.length)
                )
              }
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 text-xs font-mono uppercase tracking-[0.18em] text-white shadow-[0_0_30px_rgba(124,58,237,0.45)] hover:scale-[1.02] transition-transform cursor-pointer"
            >
              <span>
                Load More (+{Math.min(PAGE_SIZE, projects.length - visibleCount)})
              </span>
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* =====================================================================
          ACCESSIBLE CASE STUDY & LIVE DEMO INQUIRY MODAL
      ===================================================================== */}
      {activeProject && (
        <div
          onClick={closeProjectModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 sm:p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-purple-500/30 bg-[#11111c] shadow-2xl"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-purple-500/15 bg-[#11111c]/95 px-6 py-4 backdrop-blur-md">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-semibold text-violet-400">
                  {pad2(
                    projects.findIndex(
                      (p) =>
                        (p._id && p._id === activeProject._id) ||
                        p.title === activeProject.title
                    ) + 1
                  )}
                </span>
                <span className="text-slate-700">/</span>
                <span className="font-mono text-xs font-medium px-2.5 py-0.5 rounded-full border border-violet-500/25 bg-violet-500/10 text-violet-300">
                  {activeProject.category}
                </span>
                <span className="font-mono text-xs text-slate-400">
                  {activeProject.year || '2026'}
                </span>
              </div>

              <button
                type="button"
                onClick={closeProjectModal}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-purple-500/20 text-slate-400 transition-colors hover:border-purple-400/50 hover:text-white cursor-pointer"
                aria-label="Close Case Study Modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {!showInquiryForm ? (
                <>
                  <BrowserPreviewFrame project={activeProject} />

                  <div>
                    <h3
                      id="case-study-modal-title"
                      className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white"
                    >
                      {activeProject.title}
                    </h3>
                    {activeProject.client && (
                      <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-purple-300/80">
                        Client: {activeProject.client}
                      </p>
                    )}
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                      {activeProject.description}
                    </p>
                  </div>

                  {activeProject.metrics && (
                    <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-3 flex items-center gap-2.5 text-sm text-emerald-300 font-mono">
                      <TrendingUp className="h-4 w-4 shrink-0" />
                      <span>{activeProject.metrics}</span>
                    </div>
                  )}

                  {activeProject.tags?.length > 0 && (
                    <div>
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                        Technology Stack
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {activeProject.tags.map((tech, i) => (
                          <span
                            key={i}
                            className="font-mono text-xs font-medium rounded-lg border border-purple-500/20 bg-white/[0.04] px-3 py-1.5 text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-purple-500/15">
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-700"
                      >
                        <span>Open Live Site</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setShowInquiryForm(true)}
                      className="inline-flex items-center gap-2 rounded-xl bg-purple-600/25 border border-purple-400/40 px-5 py-2.5 text-sm font-semibold text-purple-200 transition-colors hover:bg-purple-600/40 cursor-pointer"
                    >
                      <Sparkles className="h-4 w-4" />
                      <span>Request Live Demo / Similar Build</span>
                    </button>
                    <a
                      href={activeProject.githubUrl || GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-purple-500/20 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-violet-400/50 hover:text-violet-300"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-bold text-white">
                      Request Live Demo — {activeProject.title}
                    </h4>
                    <button
                      type="button"
                      onClick={() => setShowInquiryForm(false)}
                      className="text-xs font-mono text-purple-300 hover:text-white cursor-pointer"
                    >
                      ← Back to Details
                    </button>
                  </div>

                  {submitStatus.message && (
                    <div
                      className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                        submitStatus.success
                          ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300'
                          : 'border-rose-400/35 bg-rose-500/10 text-rose-300'
                      }`}
                    >
                      {submitStatus.success ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                      ) : (
                        <AlertCircle className="h-4 w-4 shrink-0" />
                      )}
                      <span>{submitStatus.message}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name *"
                      value={inquiryData.name}
                      onChange={(e) =>
                        setInquiryData({ ...inquiryData, name: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/40 focus:border-purple-400 focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={inquiryData.email}
                      onChange={(e) =>
                        setInquiryData({ ...inquiryData, email: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/40 focus:border-purple-400 focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Phone / WhatsApp"
                      value={inquiryData.phone}
                      onChange={(e) =>
                        setInquiryData({ ...inquiryData, phone: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/40 focus:border-purple-400 focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Company / Brand"
                      value={inquiryData.company}
                      onChange={(e) =>
                        setInquiryData({
                          ...inquiryData,
                          company: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/40 focus:border-purple-400 focus:outline-none"
                    />
                  </div>

                  <textarea
                    rows={4}
                    required
                    value={inquiryData.message}
                    onChange={(e) =>
                      setInquiryData({ ...inquiryData, message: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/40 focus:border-purple-400 focus:outline-none"
                  />

                  <button
                    type="submit"
                    disabled={submitStatus.loading}
                    className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-700 disabled:opacity-50 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {submitStatus.loading ? 'Sending...' : 'Send Inquiry'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
