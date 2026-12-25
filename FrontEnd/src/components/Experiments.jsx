import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { sendMessage } from '../services/api';
import {
  ShoppingBag,
  Layers,
  Box,
  Truck,
  GraduationCap,
  PackageCheck,
  Rocket,
  Cpu,
  Send,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Clock,
  ShieldCheck,
  Zap,
  Mail,
  Phone,
  Building2,
  Calendar,
  DollarSign,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PROJECT_TYPES = [
  {
    id: 'E-Commerce',
    label: 'E-Commerce Store',
    badge: 'Multi-Vendor / DTC / Stripe',
    stack: 'React • Node.js • MongoDB • Stripe',
    colorHex: 0xa855f7,
    ringHex: 0xf472b6,
    scale: 1.08,
    speed: 1.1,
    icon: ShoppingBag,
  },
  {
    id: 'SaaS',
    label: 'SaaS Platform',
    badge: 'Multi-Tenant • Dashboards • Billing',
    stack: 'MERN Stack • WebSockets • Stripe SaaS',
    colorHex: 0x38bdf8,
    ringHex: 0x818cf8,
    scale: 1.02,
    speed: 1.35,
    icon: Layers,
  },
  {
    id: '3D & Animated Web',
    label: '3D / Animated Website',
    badge: '★ Special Skill: Three.js & GSAP',
    stack: 'Three.js • WebGL • GSAP ScrollTrigger',
    colorHex: 0xe879f9,
    ringHex: 0x38bdf8,
    scale: 1.2,
    speed: 1.6,
    icon: Box,
  },
  {
    id: 'Dropshipping',
    label: 'Dropshipping Engine',
    badge: 'Auto-Supplier Sync • ROAS Funnel',
    stack: 'React • Supplier API • 1-Click Checkout',
    colorHex: 0xf472b6,
    ringHex: 0xc084fc,
    scale: 1.05,
    speed: 1.25,
    icon: Truck,
  },
  {
    id: 'Course Selling',
    label: 'Course Selling LMS',
    badge: 'DRM Video • Quizzes • Certificates',
    stack: 'MERN • HLS Streaming • Stripe Connect',
    colorHex: 0x34d399,
    ringHex: 0x38bdf8,
    scale: 1.04,
    speed: 1.15,
    icon: GraduationCap,
  },
  {
    id: 'Inventory Management',
    label: 'Inventory / ERP System',
    badge: 'Warehouse WMS • POS • Barcode',
    stack: 'React • Node.js • Native MongoDB Ledger',
    colorHex: 0x60a5fa,
    ringHex: 0xa855f7,
    scale: 0.98,
    speed: 1.0,
    icon: PackageCheck,
  },
  {
    id: 'Landing Page',
    label: 'High-Converting Landing Page',
    badge: 'Product Launch • Waitlist • Motion',
    stack: 'React • Tailwind • GSAP • 99+ Speed',
    colorHex: 0xc084fc,
    ringHex: 0xf472b6,
    scale: 1.12,
    speed: 1.4,
    icon: Rocket,
  },
  {
    id: 'AI & Custom Web',
    label: 'AI / Custom Web App',
    badge: 'OpenAI • FinTech • Real Estate • Custom',
    stack: 'Full-Stack MERN • AI APIs • Cloud Edge',
    colorHex: 0x2dd4bf,
    ringHex: 0xc084fc,
    scale: 1.14,
    speed: 1.5,
    icon: Cpu,
  },
];

const BUDGET_OPTIONS = [
  '$1,000 - $3,000',
  '$3,000 - $8,000',
  '$8,000 - $15,000',
  '$15,000+ Enterprise',
];

const TIMELINE_OPTIONS = [
  'Urgent (2 - 4 Weeks)',
  '1 - 2 Months',
  '2 - 3 Months',
  'Flexible',
];

export default function Experiments() {
  const sectionRef = useRef(null);
  const canvasMountRef = useRef(null);

  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0]);
  const selectedTypeRef = useRef(PROJECT_TYPES[0]);
  const scrollProgressRef = useRef(0);

  const [formData, setFormData] = useState({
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

  useEffect(() => {
    selectedTypeRef.current = selectedType;
  }, [selectedType]);

  // Interactive Three.js 3D Holographic Project Core with Scroll & Selection Reactivity
  useEffect(() => {
    const mount = canvasMountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.1, 5.2);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Inner Holographic TorusKnot Blueprint Core
    const coreGeo = new THREE.TorusKnotGeometry(0.88, 0.24, 120, 20);
    const coreMat = new THREE.MeshBasicMaterial({
      color: selectedTypeRef.current.colorHex,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // 2. Geodesic Architectural Icosahedron Cage
    const cageGeo = new THREE.IcosahedronGeometry(1.52, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: selectedTypeRef.current.ringHex,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    rootGroup.add(cageMesh);

    // 3. Dual Orbital Gyroscope Rings
    const ring1Geo = new THREE.TorusGeometry(1.95, 0.012, 16, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xe9d5ff,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 2.6;
    rootGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.2, 0.008, 16, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.3,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 3;
    ring2.rotation.x = -Math.PI / 4;
    rootGroup.add(ring2);

    // 4. Floating Data Node Particles
    const pCount = 320;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const angle = (i / pCount) * Math.PI * 2;
      const rad = 1.65 + (Math.random() - 0.5) * 1.1;
      pPos[i * 3] = Math.cos(angle) * rad;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 2.4;
      pPos[i * 3 + 2] = Math.sin(angle) * rad;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xf5d0fe,
      size: 0.042,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(pGeo, pMat);
    rootGroup.add(particles);

    let pointerX = 0;
    let pointerY = 0;
    const onMove = (e) => {
      const rect = mount.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    mount.addEventListener('mousemove', onMove, { passive: true });

    const onResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', onResize);

    let rafId;
    let isVisible = true;
    const clock = new THREE.Clock();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(mount);

    const targetCoreColor = new THREE.Color();
    const targetRingColor = new THREE.Color();
    const targetScaleVec = new THREE.Vector3(1, 1, 1);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      const cfg = selectedTypeRef.current;
      const scrollBoost = scrollProgressRef.current * Math.PI * 1.4;

      // Smoothly morph colors & scale when client clicks different website categories
      targetCoreColor.setHex(cfg.colorHex);
      targetRingColor.setHex(cfg.ringHex);
      coreMat.color.lerp(targetCoreColor, 0.07);
      cageMat.color.lerp(targetRingColor, 0.07);

      const pulse = cfg.scale + Math.sin(t * 2.2) * 0.05;
      targetScaleVec.set(pulse, pulse, pulse);
      coreMesh.scale.lerp(targetScaleVec, 0.08);

      // Rotation combining time, category speed, cursor tilt, and scroll progress
      coreMesh.rotation.x = t * 0.32 * cfg.speed + pointerY * 0.55 + scrollBoost * 0.5;
      coreMesh.rotation.y = t * 0.44 * cfg.speed + pointerX * 0.55 + scrollBoost;

      cageMesh.rotation.y = -t * 0.2 * cfg.speed - scrollBoost * 0.4;
      cageMesh.rotation.z = t * 0.14;

      ring1.rotation.z = t * 0.35 + scrollBoost * 0.6;
      ring2.rotation.z = -t * 0.28 - scrollBoost * 0.4;

      particles.rotation.y = t * 0.18 * cfg.speed + pointerX * 0.25;
      particles.position.y = Math.sin(t * 0.8) * 0.1;

      rootGroup.rotation.y += (pointerX * 0.25 - rootGroup.rotation.y) * 0.05;
      rootGroup.rotation.x += (-pointerY * 0.2 - rootGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      mount.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      if (mount && renderer.domElement) {
        mount.removeChild(renderer.domElement);
      }
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
    };
  }, []);

  // GSAP ScrollTrigger Entrance + Scroll-Progress Sync for 3D Stage
  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      gsap.fromTo(
        '.contact-3d-reveal',
        { opacity: 0, y: 44 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus({ loading: true, success: null, message: '' });

    try {
      const payload = {
        ...formData,
        projectCategory: selectedType.id,
        projectTitle: `Custom ${selectedType.label} Build`,
        subject: `New Project Request: ${selectedType.label} (${formData.budget})`,
      };
      const res = await sendMessage(payload);
      if (res.success) {
        setSubmitStatus({
          loading: false,
          success: true,
          message:
            'Your project blueprint & inquiry have been saved to MongoDB Atlas! Abu Kalam will review and contact you within 2 hours.',
        });
        setFormData((prev) => ({
          ...prev,
          name: '',
          email: '',
          phone: '',
          company: '',
          message: '',
        }));
      } else {
        setSubmitStatus({
          loading: false,
          success: false,
          message: res.message || 'Could not submit inquiry. Please try again.',
        });
      }
    } catch (err) {
      setSubmitStatus({
        loading: false,
        success: false,
        message: 'Unable to reach backend server. Please check connection.',
      });
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-28 sm:py-36 overflow-hidden bg-[#06050c] border-t border-white/[0.06]"
    >
      {/* Anchor alias so #experiments links also land smoothly here */}
      <div id="experiments" className="absolute -top-20" aria-hidden="true" />

      {/* Atmospheric Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[720px] h-[480px] rounded-full bg-purple-600/15 blur-[180px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[560px] h-[560px] rounded-full bg-fuchsia-500/12 blur-[170px] pointer-events-none" />

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Clean, Eye-Catching Section Header */}
        <div className="contact-3d-reveal max-w-3xl mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-400/30 mb-5">
            <Sparkles className="w-3.5 h-3.5 text-purple-300" />
            <span className="text-[11px] font-mono tracking-[0.28em] uppercase text-purple-200">
              04. START YOUR PROJECT • 3D INTERACTIVE STUDIO
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-[56px] font-semibold tracking-tight text-white leading-[1.08] mb-5">
            Ready to Build Your Next{' '}
            <span className="text-lavender-glow font-bold">High-Converting Website?</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300/80 leading-relaxed max-w-2xl">
            Select your website category below—whether it&apos;s{' '}
            <span className="text-white font-medium">
              E-Commerce, SaaS, Dropshipping, LMS, ERP, or a Custom 3D Animated Experience
            </span>
            —configure your budget &amp; timeline, and send your brief directly to start building.
          </p>
        </div>

        {/* Main 12-Column Interactive Layout: Left 3D Stage + Right Project Configurator Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* =================================================================
              LEFT COLUMN (5 COLS): LIVE 3D HOLOGRAPHIC STAGE & TRUST GUARANTEES
          ================================================================= */}
          <div className="contact-3d-reveal lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            {/* Interactive Three.js 3D Holographic Card */}
            <div className="relative h-[420px] sm:h-[470px] rounded-[30px] cinematic-card border border-purple-300/35 overflow-hidden flex flex-col justify-between p-6 shadow-[0_0_70px_rgba(168,85,247,0.22)]">
              {/* Live Three.js Canvas */}
              <div
                ref={canvasMountRef}
                className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
                title="Move cursor or select project types to morph the 3D blueprint"
              />

              {/* Top HUD Bar */}
              <div className="relative z-10 flex items-center justify-between gap-2 pointer-events-none">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#090714]/80 backdrop-blur-md border border-purple-300/30">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-white">
                    3D BLUEPRINT // {selectedType.id}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-purple-200/80 bg-[#090714]/75 px-3 py-1.5 rounded-full border border-white/10">
                  60 FPS WEBGL
                </span>
              </div>

              {/* Bottom Live Selected Scope Summary Overlay */}
              <div className="relative z-10 p-5 rounded-2xl bg-[#080612]/85 backdrop-blur-xl border border-white/15 pointer-events-none space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-purple-300">
                    SELECTED ARCHITECTURE
                  </span>
                  <span className="text-[10px] font-mono text-emerald-300">
                    ● AVAILABLE FOR NEW BUILD
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white leading-snug">
                    {selectedType.label}
                  </h3>
                  <p className="text-xs font-mono text-purple-200/80 mt-0.5">
                    {selectedType.stack}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-white/10 grid grid-cols-2 gap-2 text-[11px] font-mono">
                  <div className="bg-white/[0.04] px-3 py-1.5 rounded-xl border border-white/[0.06]">
                    <span className="text-white/45 block text-[9px] uppercase">EST. BUDGET</span>
                    <span className="text-purple-200 font-semibold">{formData.budget}</span>
                  </div>
                  <div className="bg-white/[0.04] px-3 py-1.5 rounded-xl border border-white/[0.06]">
                    <span className="text-white/45 block text-[9px] uppercase">TIMELINE</span>
                    <span className="text-emerald-300 font-semibold">{formData.timeline}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Professional Client Guarantee & Direct Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl cinematic-card border border-white/10">
                <Zap className="w-4 h-4 text-purple-300 mb-2" />
                <div className="text-xs font-semibold text-white">Superfast Speed</div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  99+ Lighthouse &amp; sub-second load time
                </p>
              </div>
              <div className="p-4 rounded-2xl cinematic-card border border-white/10">
                <Clock className="w-4 h-4 text-emerald-300 mb-2" />
                <div className="text-xs font-semibold text-white">&lt; 2 Hr Response</div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Direct engineer consultation &amp; quote
                </p>
              </div>
              <div className="p-4 rounded-2xl cinematic-card border border-white/10">
                <ShieldCheck className="w-4 h-4 text-cyan-300 mb-2" />
                <div className="text-xs font-semibold text-white">Full Ownership</div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  100% clean source code + Admin CMS
                </p>
              </div>
            </div>

            {/* Direct Email / WhatsApp Quick Strip */}
            <div className="p-5 rounded-2xl cinematic-card border border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-purple-300">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-white/50">
                    DIRECT EMAIL &amp; WHATSAPP / TELEGRAM
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-white">
                    ekwebdev69@gmail.com • 01768037870
                  </div>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[10px] font-mono text-emerald-300 uppercase">
                Online Now
              </span>
            </div>
          </div>

          {/* =================================================================
              RIGHT COLUMN (7 COLS): INTERACTIVE PROJECT BUILDER & CONTACT FORM
          ================================================================= */}
          <div className="contact-3d-reveal lg:col-span-7">
            <div className="rounded-[30px] cinematic-card border border-purple-300/30 p-6 sm:p-10 shadow-[0_0_80px_rgba(168,85,247,0.18)] space-y-8">
              {/* STEP 1: SELECT WEBSITE / PROJECT CATEGORY */}
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <label className="text-xs font-mono tracking-[0.22em] uppercase text-purple-200 font-semibold">
                    01. WHAT KIND OF WEBSITE DO YOU NEED? *
                  </label>
                  <span className="text-[11px] font-mono text-purple-300/75">
                    Click to morph 3D preview
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PROJECT_TYPES.map((type) => {
                    const Icon = type.icon;
                    const active = selectedType.id === type.id;
                    return (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setSelectedType(type)}
                        className={`text-left p-3.5 rounded-2xl border transition-all duration-200 flex items-start gap-3.5 ${
                          active
                            ? 'bg-gradient-to-r from-purple-500/30 via-fuchsia-500/20 to-indigo-500/20 border-purple-300/80 shadow-[0_0_28px_rgba(192,132,252,0.3)] scale-[1.01]'
                            : 'bg-white/[0.03] border-white/10 hover:border-purple-400/40 hover:bg-white/[0.05]'
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition ${
                            active
                              ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/40'
                              : 'bg-white/[0.06] text-purple-300'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-semibold text-white truncate">
                            {type.label}
                          </div>
                          <div className="text-[11px] font-mono text-purple-200/70 truncate mt-0.5">
                            {type.badge}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* STEP 2: SELECT BUDGET & TIMELINE PILLS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-white/[0.08]">
                {/* Budget Pills */}
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-mono tracking-[0.2em] uppercase text-purple-200 font-semibold mb-3">
                    <DollarSign className="w-3.5 h-3.5 text-purple-300" />
                    <span>02. ESTIMATED BUDGET</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {BUDGET_OPTIONS.map((b) => {
                      const active = formData.budget === b;
                      return (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setFormData({ ...formData, budget: b })}
                          className={`px-3 py-2.5 rounded-xl text-[11px] font-mono transition border text-center ${
                            active
                              ? 'bg-purple-500/35 border-purple-300 text-white font-semibold shadow-[0_0_20px_rgba(168,85,247,0.3)]'
                              : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-purple-400/40'
                          }`}
                        >
                          {b}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Timeline Pills */}
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-mono tracking-[0.2em] uppercase text-purple-200 font-semibold mb-3">
                    <Calendar className="w-3.5 h-3.5 text-purple-300" />
                    <span>03. TARGET TIMELINE</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {TIMELINE_OPTIONS.map((t) => {
                      const active = formData.timeline === t;
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setFormData({ ...formData, timeline: t })}
                          className={`px-3 py-2.5 rounded-xl text-[11px] font-mono transition border text-center ${
                            active
                              ? 'bg-emerald-500/25 border-emerald-300/80 text-emerald-200 font-semibold shadow-[0_0_20px_rgba(52,211,153,0.25)]'
                              : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-purple-400/40'
                          }`}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* STEP 3: CLIENT CONTACT DETAILS FORM */}
              <form
                onSubmit={handleSubmit}
                className="space-y-4 pt-2 border-t border-white/[0.08]"
              >
                <div className="text-xs font-mono tracking-[0.2em] uppercase text-purple-200 font-semibold mb-1">
                  04. YOUR CONTACT DETAILS &amp; PROJECT BRIEF
                </div>

                {submitStatus.message && (
                  <div
                    className={`p-4 rounded-2xl flex items-start gap-3 text-xs sm:text-sm ${
                      submitStatus.success
                        ? 'bg-emerald-500/15 border border-emerald-400/40 text-emerald-200'
                        : 'bg-rose-500/15 border border-rose-400/40 text-rose-200'
                    }`}
                  >
                    {submitStatus.success ? (
                      <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 shrink-0 text-rose-400 mt-0.5" />
                    )}
                    <div>
                      <p className="font-medium">{submitStatus.message}</p>
                      {submitStatus.success && (
                        <p className="text-xs text-emerald-300/80 mt-1">
                          Saved in MongoDB Atlas — you can manage this lead in the Admin CMS Panel.
                        </p>
                      )}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono tracking-[0.2em] uppercase text-purple-200/80 mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white text-sm placeholder-white/30 focus:outline-none focus:border-purple-400 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-[0.2em] uppercase text-purple-200/80 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="sarah@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white text-sm placeholder-white/30 focus:outline-none focus:border-purple-400 transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono tracking-[0.2em] uppercase text-purple-200/80 mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-3.5 h-3.5 text-purple-300/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+880 17XX-XXXXXX / +1 (555)..."
                        className="w-full pl-9 pr-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white text-sm placeholder-white/30 focus:outline-none focus:border-purple-400 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono tracking-[0.2em] uppercase text-purple-200/80 mb-1.5">
                      Company / Brand Name
                    </label>
                    <div className="relative">
                      <Building2 className="w-3.5 h-3.5 text-purple-300/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) =>
                          setFormData({ ...formData, company: e.target.value })
                        }
                        placeholder="Your Brand or Startup Name"
                        className="w-full pl-9 pr-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white text-sm placeholder-white/30 focus:outline-none focus:border-purple-400 transition"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono tracking-[0.2em] uppercase text-purple-200/80 mb-1.5">
                    Tell Me About Your Project Goals &amp; Features *
                  </label>
                  <textarea
                    rows="4"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={`Hi Abu Kalam, we want to build a ${selectedType.label} with custom features, fast performance, and modern UI/UX...`}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white text-sm placeholder-white/30 focus:outline-none focus:border-purple-400 transition resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-[11px] font-mono text-slate-400">
                    Selected: <span className="text-purple-300 font-semibold">{selectedType.label}</span> •{' '}
                    <span className="text-emerald-300">{formData.budget}</span>
                  </div>

                  <button
                    type="submit"
                    disabled={submitStatus.loading}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-9 py-4 rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 text-white text-xs sm:text-sm font-mono tracking-[0.2em] uppercase shadow-[0_0_40px_rgba(192,132,252,0.5)] hover:scale-[1.02] transition-all disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {submitStatus.loading
                        ? 'Sending to MongoDB...'
                        : 'Launch Project Inquiry'}
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
