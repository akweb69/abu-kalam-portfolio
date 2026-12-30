import React, { useState, useEffect, useRef, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fetchProjects, fallbackProjects, sendMessage } from '../services/api';

gsap.registerPlugin(ScrollTrigger);
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  X,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Send,
  ArrowLeft,
  Building2,
  TrendingUp,
  Search,
  ChevronDown,
  Layers,
} from 'lucide-react';

const CATEGORIES = [
  'All',
  'E-Commerce',
  'SaaS',
  'Landing Page',
  'Dropshipping',
  'Gaming',
  'Course Selling',
  'Inventory Management',
  'Real Estate & Booking',
  'FinTech & Crypto',
  'AI & Custom Web',
];

const FALLBACK_IMG =
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=75&fm=webp';

const PAGE_SIZE = 12;

export default function Projects() {
  // Instant 0ms render from local 105-project cache, then background sync with MongoDB Atlas
  const [projects, setProjects] = useState(fallbackProjects);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyFeatured, setOnlyFeatured] = useState(false);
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
  const headerRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    if (!section || !header) return;

    const ctx = gsap.context(() => {
      const hTl = gsap.timeline({ paused: true });
      hTl.fromTo(
        header.children,
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out' }
      );

      ScrollTrigger.create({
        trigger: header,
        start: 'top 84%',
        end: 'bottom 15%',
        onEnter: () => hTl.restart(true),
        onEnterBack: () => hTl.restart(true),
      });

      ScrollTrigger.create({
        trigger: header,
        start: 'top bottom',
        end: 'bottom top',
        onLeave: () => hTl.pause(0),
        onLeaveBack: () => hTl.pause(0),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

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

  // Reset pagination to 12 whenever category or search changes for instant snappy UX
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [selectedCategory, searchQuery, onlyFeatured]);

  // Precompute category counts in one fast pass
  const categoryCounts = useMemo(() => {
    const counts = { All: projects.length };
    for (const cat of CATEGORIES) {
      if (cat !== 'All') counts[cat] = 0;
    }
    for (const p of projects) {
      const c = p.category || '';
      if (counts[c] !== undefined) {
        counts[c] += 1;
      }
    }
    return counts;
  }, [projects]);

  // Instant memoized filtering across 105+ projects
  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      if (
        selectedCategory !== 'All' &&
        p.category?.toLowerCase() !== selectedCategory.toLowerCase()
      ) {
        return false;
      }
      if (onlyFeatured && !p.featured) {
        return false;
      }
      if (!q) return true;
      const inTitle = p.title?.toLowerCase().includes(q);
      const inCategory = p.category?.toLowerCase().includes(q);
      const inDesc = p.description?.toLowerCase().includes(q);
      const inClient = p.client?.toLowerCase().includes(q);
      const inTags = p.tags?.some((t) => t.toLowerCase().includes(q));
      return inTitle || inCategory || inDesc || inClient || inTags;
    });
  }, [projects, selectedCategory, searchQuery, onlyFeatured]);

  const visibleProjects = useMemo(
    () => filteredProjects.slice(0, visibleCount),
    [filteredProjects, visibleCount]
  );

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
    } catch (err) {
      setSubmitStatus({
        loading: false,
        success: false,
        message: 'Unable to reach backend server. Please check connection.',
      });
    }
  };

  // GPU-accelerated 3D Tilt & Image Parallax on Hover
  const handleMouseMove = (e, cardEl) => {
    const rect = cardEl.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const normX = (x - rect.width / 2) / (rect.width / 2);
    const normY = (y - rect.height / 2) / (rect.height / 2);

    const rotateX = normY * -3.5;
    const rotateY = normX * 3.5;

    cardEl.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.008, 1.008, 1.008)`;
  };

  const handleMouseLeave = (cardEl) => {
    cardEl.style.transform =
      'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative py-24 sm:py-36 overflow-hidden bg-[#06050c]"
    >
      {/* Atmospheric Glow Orbs */}
      <div className="absolute top-[8%] right-[-10%] w-[640px] h-[640px] rounded-full bg-purple-700/15 blur-[170px] pointer-events-none" />
      <div className="absolute bottom-[12%] left-[-10%] w-[600px] h-[600px] rounded-full bg-fuchsia-600/12 blur-[170px] pointer-events-none" />

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Editorial Section Header */}
        <div
          ref={headerRef}
          className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 sm:mb-14 gap-8"
        >
          <div>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-400/25 mb-4">
              <Layers className="w-3.5 h-3.5 text-purple-300" />
              <span className="text-[11px] font-mono tracking-[0.28em] uppercase text-purple-200">
                05. SELECTED WORKS • {projects.length}+ PRODUCTION BUILDS
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-[56px] font-semibold tracking-tight text-white leading-[1.08]">
              Every Kind of Website,{' '}
              <span className="text-lavender-glow font-bold">Engineered for Speed</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-300/80 max-w-xl leading-relaxed">
            Browse <span className="text-white font-semibold">{projects.length}+ real-world projects</span> across{' '}
            <span className="text-purple-200">
              E-Commerce, SaaS, Dropshipping, Landing Pages, Gaming, Course Selling LMS, Inventory ERP, Real Estate, FinTech, and AI Custom Web
            </span>
            —combining full-stack MERN reliability with signature Three.js 3D &amp; GSAP motion.
          </p>
        </div>

        {/* Instant Search Bar + Featured Toggle + Status Counter */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-7">
          <div className="relative flex-1 max-w-xl">
            <Search className="w-4 h-4 text-purple-300/70 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 105+ projects by industry, title, tech stack (e.g. Stripe, POS, 3D, LMS, Crypto)..."
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white/[0.04] border border-white/15 text-sm text-white placeholder-white/40 focus:outline-none focus:border-purple-400/70 transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setOnlyFeatured((prev) => !prev)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-mono tracking-[0.16em] uppercase border transition flex items-center gap-2 ${
                onlyFeatured
                  ? 'bg-amber-500/20 border-amber-400/60 text-amber-200 shadow-[0_0_20px_rgba(251,191,36,0.25)]'
                  : 'bg-white/[0.03] border-white/10 text-white/65 hover:text-white hover:border-purple-400/35'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Featured Builds</span>
            </button>

            <div className="px-4 py-2.5 rounded-2xl bg-white/[0.03] border border-white/10 text-xs font-mono text-purple-200/85">
              Showing <span className="text-white font-bold">{visibleProjects.length}</span> of{' '}
              <span className="text-purple-300 font-bold">{filteredProjects.length}</span> Projects
            </div>
          </div>
        </div>

        {/* 10 Category Filter Tabs with Live Counts */}
        <div className="flex flex-wrap items-center gap-2 mb-12 sm:mb-16">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            const count = categoryCounts[cat] ?? 0;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-full text-[11px] font-mono tracking-[0.14em] uppercase transition-all duration-200 flex items-center gap-2 ${
                  active
                    ? 'bg-gradient-to-r from-purple-500/45 to-pink-500/45 border border-purple-300/75 text-white shadow-[0_0_25px_rgba(192,132,252,0.35)]'
                    : 'bg-white/[0.03] border border-white/10 text-white/65 hover:text-white hover:border-purple-400/35'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    active ? 'bg-white/20 text-white' : 'bg-white/10 text-purple-200/90'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid (Smart Windowed Pagination for 60 FPS Speed) */}
        {filteredProjects.length === 0 ? (
          <div className="py-20 text-center rounded-3xl cinematic-card border border-white/10 p-10">
            <p className="text-lg text-white font-medium mb-2">
              No projects matched &ldquo;{searchQuery}&rdquo; in {selectedCategory}
            </p>
            <p className="text-sm text-slate-400 mb-6">
              Try clearing your search filter or switching to &ldquo;All&rdquo; categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                setOnlyFeatured(false);
              }}
              className="px-6 py-2.5 rounded-full bg-purple-600/40 border border-purple-400/50 text-xs font-mono uppercase tracking-widest text-white hover:bg-purple-600/60 transition"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {visibleProjects.map((project, idx) => (
                <article
                  key={project._id || project.order || idx}
                  onClick={() => openProjectModal(project, false)}
                  onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
                  onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
                  className={`editorial-work-card group cursor-pointer rounded-[26px] cinematic-card overflow-hidden transition-transform duration-300 will-change-transform ${
                    selectedCategory === 'All' && !searchQuery && !onlyFeatured
                      ? project.spanClass || 'lg:col-span-6'
                      : 'lg:col-span-6'
                  }`}
                >
                  {/* Immersive Visual Frame */}
                  <div
                    className={`relative w-full overflow-hidden bg-[#0c0818] ${
                      selectedCategory === 'All' && !searchQuery && !onlyFeatured
                        ? project.aspectClass || 'h-[400px]'
                        : 'h-[390px] sm:h-[430px]'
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
                      className="work-preview-img w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />

                    {/* Atmospheric Vignette & Lavender Rim */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070510] via-[#070510]/50 to-transparent opacity-95 group-hover:opacity-85 transition-opacity duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 via-transparent to-pink-500/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Top Metadata Row: Index + Category + Impact Metric + Year */}
                    <div className="absolute top-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2 z-10">
                      <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#080612]/80 backdrop-blur-md border border-white/15">
                        <span className="text-xs font-mono font-bold text-purple-300">
                          #{project.index || String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-purple-400" />
                        <span className="text-[11px] font-mono tracking-[0.14em] uppercase text-white/95">
                          {project.category}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {project.metrics && (
                          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 backdrop-blur-md border border-emerald-400/30 text-[10px] font-mono text-emerald-300">
                            <TrendingUp className="w-3 h-3" />
                            <span>{project.metrics.split('•')[0].trim()}</span>
                          </span>
                        )}
                        <span className="px-3 py-1 rounded-full bg-[#080612]/80 backdrop-blur-md border border-white/10 text-[10px] font-mono text-purple-200/85">
                          {project.year || '2026'}
                        </span>
                      </div>
                    </div>

                    {/* Bottom Editorial Overlay Content */}
                    <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                      <div className="max-w-xl">
                        {project.client && (
                          <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-purple-300/85 mb-1">
                            CLIENT: {project.client}
                          </p>
                        )}
                        <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight leading-snug mb-2 group-hover:text-purple-200 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-300/85 line-clamp-2 leading-relaxed">
                          {project.description}
                        </p>

                        {/* Tech Stack Pills */}
                        <div className="flex flex-wrap gap-1.5 mt-3.5">
                          {project.tags?.slice(0, 5).map((tag, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider uppercase bg-white/[0.08] text-purple-200/95 border border-white/10"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Interactive "View Project →" Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openProjectModal(project, false);
                        }}
                        className="self-start sm:self-end shrink-0 inline-flex items-center gap-2.5 pl-4 pr-2 py-1.5 rounded-full bg-white/[0.09] group-hover:bg-purple-500/35 border border-purple-300/30 group-hover:border-purple-300/75 backdrop-blur-xl text-[11px] font-mono tracking-[0.16em] uppercase text-white transition-all duration-300 shadow-[0_0_25px_rgba(168,85,247,0.25)]"
                      >
                        <span>Details &amp; Demo</span>
                        <span className="w-7 h-7 rounded-full bg-gradient-to-tr from-purple-500 to-pink-400 flex items-center justify-center text-white group-hover:rotate-45 transition-transform duration-300">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Smart Windowed Pagination Controls (Load More + Show All) */}
            {visibleCount < filteredProjects.length && (
              <div className="mt-14 sm:mt-20 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((prev) =>
                      Math.min(prev + PAGE_SIZE, filteredProjects.length)
                    )
                  }
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 text-white text-xs sm:text-sm font-mono tracking-[0.2em] uppercase shadow-[0_0_40px_rgba(192,132,252,0.45)] hover:scale-[1.02] transition-all"
                >
                  <span>
                    Load More Projects (+
                    {Math.min(PAGE_SIZE, filteredProjects.length - visibleCount)})
                  </span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredProjects.length)}
                  className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-purple-300/35 text-purple-200 text-xs font-mono tracking-[0.18em] uppercase transition"
                >
                  <span>Show All {filteredProjects.length} Projects</span>
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* =====================================================================
          PROJECT DETAILS MODAL + LIVE LINK CLIENT INQUIRY FORM
      ===================================================================== */}
      {activeProject && (
        <div
          onClick={closeProjectModal}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl my-auto rounded-3xl cinematic-card border border-purple-300/40 overflow-hidden shadow-[0_0_100px_rgba(168,85,247,0.4)] max-h-[92vh] flex flex-col"
          >
            {/* Modal Top Image Header */}
            <div className="relative h-56 sm:h-72 w-full shrink-0 overflow-hidden">
              <img
                src={activeProject.imageUrl || FALLBACK_IMG}
                alt={activeProject.title}
                onError={(e) => {
                  if (e.currentTarget.src !== FALLBACK_IMG) {
                    e.currentTarget.src = FALLBACK_IMG;
                  }
                }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090714] via-[#090714]/55 to-transparent" />

              {/* Close Button */}
              <button
                type="button"
                onClick={closeProjectModal}
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-black/65 border border-white/20 flex items-center justify-center text-white/80 hover:text-white transition"
                aria-label="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header Badges */}
              <div className="absolute bottom-5 left-7 right-7 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3.5 py-1 rounded-full bg-purple-500/30 border border-purple-300/50 text-xs font-mono text-purple-200 uppercase">
                    {activeProject.category}
                  </span>
                  {activeProject.client && (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-white/85">
                      <Building2 className="w-3.5 h-3.5 text-purple-300" />
                      <span>{activeProject.client}</span>
                    </span>
                  )}
                  <span className="text-xs font-mono text-white/65">
                    {activeProject.year || '2026'}
                  </span>
                </div>

                {activeProject.metrics && (
                  <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-xs font-mono text-emerald-300">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>{activeProject.metrics}</span>
                  </span>
                )}
              </div>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 sm:p-9 overflow-y-auto space-y-6">
              {!showInquiryForm ? (
                /* VIEW 1: FULL REALISTIC CASE STUDY DETAILS */
                <>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-3">
                      {activeProject.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed">
                      {activeProject.description}
                    </p>
                  </div>

                  {/* Challenge & Solution Grid */}
                  {(activeProject.challenge || activeProject.solution) && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {activeProject.challenge && (
                        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                          <h4 className="text-xs font-mono tracking-[0.22em] uppercase text-pink-300 mb-2">
                            THE CHALLENGE
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-300/80 leading-relaxed">
                            {activeProject.challenge}
                          </p>
                        </div>
                      )}
                      {activeProject.solution && (
                        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                          <h4 className="text-xs font-mono tracking-[0.22em] uppercase text-emerald-300 mb-2">
                            THE ARCHITECTURE &amp; SOLUTION
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-300/80 leading-relaxed">
                            {activeProject.solution}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Key Features List */}
                  {activeProject.keyFeatures && activeProject.keyFeatures.length > 0 && (
                    <div>
                      <h4 className="text-xs font-mono tracking-[0.22em] uppercase text-purple-300 mb-3">
                        KEY SYSTEM CAPABILITIES
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {activeProject.keyFeatures.map((feat, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.07]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                            <span className="text-xs sm:text-sm text-slate-200">
                              {feat}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tech Stack Tags */}
                  <div>
                    <h4 className="text-xs font-mono tracking-[0.22em] uppercase text-purple-300/80 mb-3">
                      TECHNOLOGY STACK
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.tags?.map((tag, i) => (
                        <span
                          key={i}
                          className="px-3.5 py-1 rounded-full text-xs font-mono bg-white/[0.05] border border-white/10 text-purple-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Bar: Clicking Live Link Opens the Client Contact Form! */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setShowInquiryForm(true)}
                        className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 text-white text-xs font-mono tracking-[0.2em] uppercase shadow-[0_0_35px_rgba(192,132,252,0.45)] hover:scale-[1.02] transition-all"
                      >
                        <span>View Live Link / Request Demo</span>
                        <ExternalLink className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowInquiryForm(true)}
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-purple-300/35 text-purple-200 text-xs font-mono tracking-[0.18em] uppercase transition"
                      >
                        <Sparkles className="w-4 h-4 text-purple-300" />
                        <span>Build Similar Project</span>
                      </button>
                    </div>

                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-white/75 hover:text-white text-xs font-mono tracking-[0.18em] uppercase transition"
                      >
                        <Github className="w-4 h-4" />
                        <span>Architecture Repo</span>
                      </a>
                    )}
                  </div>
                </>
              ) : (
                /* VIEW 2: CLIENT PROJECT INQUIRY CONTACT FORM (Opened when clicking Live Link!) */
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
                    <div>
                      <button
                        type="button"
                        onClick={() => setShowInquiryForm(false)}
                        className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.18em] uppercase text-purple-300 hover:text-white mb-2 transition"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back to Case Study</span>
                      </button>
                      <h3 className="text-xl sm:text-2xl font-semibold text-white">
                        Request Live Demo Access &amp; Project Quote
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300/80 mt-1">
                        Selected Project:{' '}
                        <span className="text-purple-300 font-semibold">
                          {activeProject.title}
                        </span>{' '}
                        ({activeProject.category})
                      </p>
                    </div>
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
                            You can now view and manage this inquiry directly inside the Admin CMS Panel!
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono tracking-[0.22em] uppercase text-purple-200/80 mb-1.5">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={inquiryData.name}
                          onChange={(e) =>
                            setInquiryData({ ...inquiryData, name: e.target.value })
                          }
                          placeholder="e.g. Alexander Wright"
                          className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white text-sm placeholder-white/30 focus:outline-none focus:border-purple-400"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono tracking-[0.22em] uppercase text-purple-200/80 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={inquiryData.email}
                          onChange={(e) =>
                            setInquiryData({ ...inquiryData, email: e.target.value })
                          }
                          placeholder="alex@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white text-sm placeholder-white/30 focus:outline-none focus:border-purple-400"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono tracking-[0.22em] uppercase text-purple-200/80 mb-1.5">
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          type="text"
                          required
                          value={inquiryData.phone}
                          onChange={(e) =>
                            setInquiryData({ ...inquiryData, phone: e.target.value })
                          }
                          placeholder="+880 17XX-XXXXXX / +1 (555)..."
                          className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white text-sm placeholder-white/30 focus:outline-none focus:border-purple-400"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono tracking-[0.22em] uppercase text-purple-200/80 mb-1.5">
                          Company / Brand Name
                        </label>
                        <input
                          type="text"
                          value={inquiryData.company}
                          onChange={(e) =>
                            setInquiryData({ ...inquiryData, company: e.target.value })
                          }
                          placeholder="Your Company or Store Name"
                          className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white text-sm placeholder-white/30 focus:outline-none focus:border-purple-400"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono tracking-[0.22em] uppercase text-purple-200/80 mb-1.5">
                          Estimated Budget Range
                        </label>
                        <select
                          value={inquiryData.budget}
                          onChange={(e) =>
                            setInquiryData({ ...inquiryData, budget: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-[#120d24] border border-white/15 text-white text-sm focus:outline-none focus:border-purple-400"
                        >
                          <option value="$1,000 - $3,000">$1,000 - $3,000</option>
                          <option value="$3,000 - $8,000">$3,000 - $8,000</option>
                          <option value="$8,000 - $15,000">$8,000 - $15,000</option>
                          <option value="$15,000+ Enterprise">$15,000+ Enterprise</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono tracking-[0.22em] uppercase text-purple-200/80 mb-1.5">
                          Target Timeline
                        </label>
                        <select
                          value={inquiryData.timeline}
                          onChange={(e) =>
                            setInquiryData({ ...inquiryData, timeline: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-[#120d24] border border-white/15 text-white text-sm focus:outline-none focus:border-purple-400"
                        >
                          <option value="Urgent (2 - 4 Weeks)">Urgent (2 - 4 Weeks)</option>
                          <option value="1 - 2 Months">1 - 2 Months</option>
                          <option value="2 - 3 Months">2 - 3 Months</option>
                          <option value="Flexible">Flexible</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono tracking-[0.22em] uppercase text-purple-200/80 mb-1.5">
                        Project Details &amp; Custom Requirements *
                      </label>
                      <textarea
                        rows="4"
                        required
                        value={inquiryData.message}
                        onChange={(e) =>
                          setInquiryData({ ...inquiryData, message: e.target.value })
                        }
                        placeholder="Describe your custom features, live demo request, or business goals..."
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white text-sm placeholder-white/30 focus:outline-none focus:border-purple-400 resize-none"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-4 pt-3">
                      <button
                        type="button"
                        onClick={() => setShowInquiryForm(false)}
                        className="px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono uppercase tracking-[0.18em] text-white/75"
                      >
                        Cancel
                      </button>

                      <button
                        type="submit"
                        disabled={submitStatus.loading}
                        className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 text-white text-xs font-mono tracking-[0.2em] uppercase shadow-[0_0_35px_rgba(192,132,252,0.45)] hover:opacity-95 transition disabled:opacity-50"
                      >
                        <Send className="w-4 h-4" />
                        <span>
                          {submitStatus.loading
                            ? 'Sending to MongoDB...'
                            : 'Send Inquiry & Request Live Link'}
                        </span>
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
