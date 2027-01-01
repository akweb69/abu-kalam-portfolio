import React, { useState, useEffect, useRef } from 'react';
import BrandLogo from './BrandLogo';
import { sendMessage } from '../services/api';
import {
  ArrowUpRight,
  ArrowUp,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  X,
  Phone,
  MessageCircle,
} from 'lucide-react';
import gsap from 'gsap';

export default function Footer() {
  const [contactOpen, setContactOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    whatsapp: '',
    projectName: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ loading: false, success: null, message: '' });
  const successRef = useRef(null);

  useEffect(() => {
    const onOpenModal = () => setContactOpen(true);
    window.addEventListener('open-contact-modal', onOpenModal);
    return () => window.removeEventListener('open-contact-modal', onOpenModal);
  }, []);

  // Subtle 3D Hover Tilt on CTA button
  const handleButtonTilt = (e, el) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y - rect.height / 2) / (rect.height / 2)) * -8;
    const ry = ((x - rect.width / 2) / (rect.width / 2)) * 8;
    el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.03)`;
  };

  const handleButtonReset = (el) => {
    el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Please provide a phone or contact number.';
    }
    if (!formData.whatsapp.trim()) {
      nextErrors.whatsapp = 'Please provide your WhatsApp number.';
    }
    if (!formData.projectName.trim()) {
      nextErrors.projectName = 'Please enter your project name.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please write a brief message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setStatus({ loading: true, success: null, message: '' });
    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        whatsapp: formData.whatsapp.trim(),
        projectTitle: formData.projectName.trim(),
        subject: `Project Inquiry: ${formData.projectName.trim()}`,
        message: `${formData.message.trim()}${
          formData.whatsapp.trim() ? `\n\nWhatsApp: ${formData.whatsapp.trim()}` : ''
        }`,
      };
      const res = await sendMessage(payload);
      if (res.success) {
        setStatus({
          loading: false,
          success: true,
          message: 'Your inquiry has been received. Abu Kalam will respond shortly.',
        });
      } else {
        setStatus({
          loading: false,
          success: false,
          message: res.message || 'Unable to send message. Please try again.',
        });
      }
    } catch {
      setStatus({
        loading: false,
        success: false,
        message: 'Could not reach the backend server. Please verify it is running.',
      });
    }
  };

  const resetModalState = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      whatsapp: '',
      projectName: '',
      message: '',
    });
    setErrors({});
    setStatus({ loading: false, success: null, message: '' });
  };

  useEffect(() => {
    if (status.success && successRef.current) {
      gsap.fromTo(
        successRef.current.querySelectorAll('.success-anim'),
        { opacity: 0, y: 18, scale: 0.92 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'back.out(1.6)',
        }
      );
    }
  }, [status.success]);

  return (
    <footer
      id="contact"
      className="relative pt-32 sm:pt-44 pb-14 overflow-hidden bg-[#040309] border-t border-white/[0.06]"
    >
      {/* Atmospheric Glowing Aurora & Floating Bioluminescent Spores */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[920px] h-[460px] rounded-full bg-gradient-to-r from-purple-700/20 via-fuchsia-600/18 to-indigo-700/20 blur-[170px] animate-pulse-glow pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1100px] h-[280px] rounded-full bg-purple-900/20 blur-[150px] pointer-events-none" />

      {/* Subtle Floating Glowing Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {[
          ['14%', '22%', 'w-1.5 h-1.5', '0s'],
          ['28%', '68%', 'w-2 h-2', '1.5s'],
          ['46%', '18%', 'w-1 h-1', '2.4s'],
          ['64%', '74%', 'w-2 h-2', '0.8s'],
          ['78%', '30%', 'w-1.5 h-1.5', '3.1s'],
          ['86%', '62%', 'w-1 h-1', '1.9s'],
        ].map(([left, top, size, delay], i) => (
          <span
            key={i}
            style={{ left, top, animationDelay: delay }}
            className={`absolute ${size} rounded-full bg-purple-300/60 shadow-[0_0_16px_rgba(216,180,254,0.9)] animate-float-slow`}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Main Finale Statement */}
        <div className="max-w-4xl mx-auto text-center mb-24 sm:mb-32">
          <p className="text-[11px] font-mono tracking-[0.38em] uppercase text-purple-300/75 mb-6">
            08. WHAT&apos;S NEXT
          </p>

          <h2 className="text-4xl sm:text-6xl lg:text-[74px] font-semibold tracking-[-0.025em] text-white leading-[1.06] mb-12">
            Have an idea worth{' '}
            <span className="text-lavender-glow font-bold">bringing to life?</span>
          </h2>

          {/* Prominent Interactive "Let's Create →" CTA with 3D Hover Tilt */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              onMouseMove={(e) => handleButtonTilt(e, e.currentTarget)}
              onMouseLeave={(e) => handleButtonReset(e.currentTarget)}
              className="group inline-flex items-center gap-5 pl-9 pr-3.5 py-3.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-purple-300/35 hover:border-purple-300/80 backdrop-blur-2xl text-white text-sm sm:text-base font-medium tracking-[0.2em] uppercase transition-all duration-300 shadow-[0_0_55px_rgba(168,85,247,0.3)] hover:shadow-[0_0_80px_rgba(216,180,254,0.55)]"
            >
              <span>Let&apos;s Create</span>
              <span className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-500 via-fuchsia-500 to-pink-400 flex items-center justify-center text-white shadow-lg group-hover:rotate-45 transition-transform duration-300">
                <ArrowUpRight className="w-5 h-5" />
              </span>
            </button>
          </div>
        </div>

        {/* Footer Bottom Navigation & Branding Bar */}
        <div className="pt-12 border-t border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <BrandLogo showSubtitle />
          </a>

          {/* Navigation Links */}
          <nav className="flex flex-wrap items-center justify-center gap-8 text-xs font-mono tracking-[0.22em] uppercase text-white/65">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-white transition-colors"
            >
              Home
            </a>
            <a
              href="#process"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#process')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-white transition-colors"
            >
              About
            </a>
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-white transition-colors"
            >
              Work
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-white transition-colors"
            >
              Start Project
            </a>
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="hover:text-purple-300 transition-colors uppercase"
            >
              Quick Message
            </button>
            <a
              href="http://localhost:5174"
              target="_blank"
              rel="noreferrer"
              className="text-purple-300/80 hover:text-purple-200 transition-colors"
            >
              CMS
            </a>
          </nav>

          {/* Social Links & Scroll Top */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-full bg-white/[0.04] hover:bg-purple-500/20 border border-white/10 hover:border-purple-300/50 flex items-center justify-center text-white/70 hover:text-white transition-all"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full bg-white/[0.04] hover:bg-purple-500/20 border border-white/10 hover:border-purple-300/50 flex items-center justify-center text-white/70 hover:text-white transition-all"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
              className="w-10 h-10 rounded-full bg-white/[0.04] hover:bg-purple-500/20 border border-white/10 hover:border-purple-300/50 flex items-center justify-center text-white/70 hover:text-white transition-all"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="ml-2 w-10 h-10 rounded-full bg-purple-500/15 hover:bg-purple-500/30 border border-purple-300/35 flex items-center justify-center text-purple-200 hover:text-white transition-all"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Minimal Copyright Line */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono tracking-[0.2em] uppercase text-white/35">
          <p>© {new Date().getFullYear()} ABU KALAM. ALL RIGHTS RESERVED.</p>
          <p>DESIGNED & ENGINEERED WITH THREE.JS • GSAP • MONGODB NATIVE</p>
        </div>
      </div>

      {/* Interactive Contact Modal (Connected to Native MongoDB /api/messages) */}
      {contactOpen && (
        <div
          onClick={() => setContactOpen(false)}
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl overscroll-contain"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-3xl bg-[#100f1c] ring-1 ring-white/[0.1] shadow-[0_32px_100px_-15px_rgba(124,58,237,0.4)] overflow-hidden"
          >
            {/* Modal Header */}
            <div className="shrink-0 flex items-center justify-between px-7 sm:px-9 py-6 border-b border-white/[0.07]">
              <div>
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-violet-300">
                  Start a Project
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
                  Let&apos;s Create Together
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                className="w-10 h-10 rounded-full bg-white/[0.05] ring-1 ring-white/[0.1] flex items-center justify-center text-white/75 hover:bg-white/[0.12] hover:text-white transition cursor-pointer"
                aria-label="Close Contact Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div
              data-lenis-prevent
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-7 sm:p-9 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-purple-500/35"
            >
              {status.success ? (
                <div
                  ref={successRef}
                  className="py-10 px-4 text-center flex flex-col items-center justify-center"
                >
                  <div className="success-anim relative mb-6">
                    <div className="absolute inset-0 rounded-full bg-emerald-500/25 blur-xl animate-pulse" />
                    <div className="relative h-20 w-20 rounded-full bg-emerald-500/15 ring-2 ring-emerald-400/60 flex items-center justify-center text-emerald-300">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                  </div>

                  <p className="success-anim font-mono text-[11px] uppercase tracking-[0.28em] text-emerald-300 mb-2">
                    Message Transmitted
                  </p>
                  <h4 className="success-anim text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    Thank You, {formData.name || 'Partner'}!
                  </h4>
                  <p className="success-anim mt-3 text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
                    Your inquiry for{' '}
                    <span className="text-white font-semibold">
                      {formData.projectName}
                    </span>{' '}
                    has been saved. Abu Kalam will reach out via email or WhatsApp shortly.
                  </p>

                  <div className="success-anim mt-8 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={resetModalState}
                      className="rounded-xl bg-white/[0.06] ring-1 ring-white/[0.1] px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-200 hover:bg-white/[0.12] hover:text-white transition cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        resetModalState();
                        setContactOpen(false);
                      }}
                      className="rounded-xl bg-violet-600 px-6 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-violet-500 transition cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {status.success === false && status.message && (
                    <div className="mb-6 p-4 rounded-2xl flex items-start gap-3 text-xs sm:text-sm bg-rose-500/12 ring-1 ring-rose-400/35 text-rose-200">
                      <AlertCircle className="w-5 h-5 shrink-0 text-rose-400 mt-0.5" />
                      <span>{status.message}</span>
                    </div>
                  )}

                  <form noValidate onSubmit={handleFormSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div>
                        <label className="block text-[10.5px] font-mono tracking-[0.2em] uppercase text-slate-300 mb-2">
                          Your Name <span className="text-rose-400">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => handleFieldChange('name', e.target.value)}
                          placeholder="e.g. Tariqul Islam"
                          className={`w-full px-4 py-3 rounded-xl bg-white/[0.04] text-white text-sm placeholder-white/30 focus:outline-none transition ${
                            errors.name
                              ? 'ring-1 ring-rose-500/70 focus:ring-rose-400'
                              : 'ring-1 ring-white/[0.12] focus:ring-violet-400'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-[10.5px] font-mono tracking-[0.2em] uppercase text-slate-300 mb-2">
                          Email Address <span className="text-rose-400">*</span>
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          placeholder="you@company.com"
                          className={`w-full px-4 py-3 rounded-xl bg-white/[0.04] text-white text-sm placeholder-white/30 focus:outline-none transition ${
                            errors.email
                              ? 'ring-1 ring-rose-500/70 focus:ring-rose-400'
                              : 'ring-1 ring-white/[0.12] focus:ring-violet-400'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Phone / Contact Number */}
                      <div>
                        <label className="block text-[10.5px] font-mono tracking-[0.2em] uppercase text-slate-300 mb-2">
                          Contact / Phone Number <span className="text-rose-400">*</span>
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => handleFieldChange('phone', e.target.value)}
                            placeholder="+880 1XXX-XXXXXX"
                            className={`w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.04] text-white text-sm placeholder-white/30 focus:outline-none transition ${
                              errors.phone
                                ? 'ring-1 ring-rose-500/70 focus:ring-rose-400'
                                : 'ring-1 ring-white/[0.12] focus:ring-violet-400'
                            }`}
                          />
                        </div>
                        {errors.phone && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>

                      {/* WhatsApp Number */}
                      <div>
                        <label className="block text-[10.5px] font-mono tracking-[0.2em] uppercase text-slate-300 mb-2">
                          WhatsApp Number <span className="text-rose-400">*</span>
                        </label>
                        <div className="relative">
                          <MessageCircle className="w-4 h-4 text-emerald-400/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="tel"
                            value={formData.whatsapp}
                            onChange={(e) => handleFieldChange('whatsapp', e.target.value)}
                            placeholder="+880 1XXX-XXXXXX"
                            className={`w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.04] text-white text-sm placeholder-white/30 focus:outline-none transition ${
                              errors.whatsapp
                                ? 'ring-1 ring-rose-500/70 focus:ring-rose-400'
                                : 'ring-1 ring-white/[0.12] focus:ring-violet-400'
                            }`}
                          />
                        </div>
                        {errors.whatsapp && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.whatsapp}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Project Name */}
                    <div>
                      <label className="block text-[10.5px] font-mono tracking-[0.2em] uppercase text-slate-300 mb-2">
                        Project Name <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.projectName}
                        onChange={(e) => handleFieldChange('projectName', e.target.value)}
                        placeholder="e.g. Custom E-Commerce Store / SaaS Platform"
                        className={`w-full px-4 py-3 rounded-xl bg-white/[0.04] text-white text-sm placeholder-white/30 focus:outline-none transition ${
                          errors.projectName
                            ? 'ring-1 ring-rose-500/70 focus:ring-rose-400'
                            : 'ring-1 ring-white/[0.12] focus:ring-violet-400'
                        }`}
                      />
                      {errors.projectName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.projectName}</span>
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-[10.5px] font-mono tracking-[0.2em] uppercase text-slate-300 mb-2">
                        Message <span className="text-rose-400">*</span>
                      </label>
                      <textarea
                        rows="4"
                        value={formData.message}
                        onChange={(e) => handleFieldChange('message', e.target.value)}
                        placeholder="Tell me about your project goals, timeline, and key requirements..."
                        className={`w-full px-4 py-3 rounded-xl bg-white/[0.04] text-white text-sm placeholder-white/30 focus:outline-none resize-none transition ${
                          errors.message
                            ? 'ring-1 ring-rose-500/70 focus:ring-rose-400'
                            : 'ring-1 ring-white/[0.12] focus:ring-violet-400'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={status.loading}
                      className="w-full inline-flex items-center justify-center gap-3 py-3.5 px-6 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs sm:text-sm font-semibold tracking-wide shadow-[0_0_32px_rgba(124,58,237,0.4)] transition disabled:opacity-50 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>{status.loading ? 'Sending Message...' : 'Send Message'}</span>
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
