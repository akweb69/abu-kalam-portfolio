import React, { useState } from 'react';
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
} from 'lucide-react';

export default function Footer() {
  const [contactOpen, setContactOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ loading: false, success: null, message: '' });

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

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: null, message: '' });
    try {
      const res = await sendMessage(formData);
      if (res.success) {
        setStatus({
          loading: false,
          success: true,
          message: 'Your message has been transmitted to MongoDB!',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({
          loading: false,
          success: false,
          message: res.message || 'Unable to send message.',
        });
      }
    } catch (err) {
      setStatus({
        loading: false,
        success: false,
        message: 'Could not reach the backend server. Please verify it is running.',
      });
    }
  };

  return (
    <footer
      id="footer"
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
            05. WHAT&apos;S NEXT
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

      {/* Interactive Contact Drawer / Modal (Connected to Native MongoDB /api/messages) */}
      {contactOpen && (
        <div
          onClick={() => setContactOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-3xl cinematic-card border border-purple-300/40 p-7 sm:p-10 shadow-[0_0_90px_rgba(168,85,247,0.35)]"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-purple-300">
                  INITIATE TRANSMISSION
                </p>
                <h3 className="text-2xl sm:text-3xl font-semibold text-white mt-1">
                  Let&apos;s Create Together
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                className="w-10 h-10 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white/75 hover:text-white transition"
                aria-label="Close Contact Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {status.message && (
              <div
                className={`mb-6 p-4 rounded-2xl flex items-start gap-3 text-xs sm:text-sm ${
                  status.success
                    ? 'bg-emerald-500/15 border border-emerald-400/35 text-emerald-200'
                    : 'bg-rose-500/15 border border-rose-400/35 text-rose-200'
                }`}
              >
                {status.success ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />
                ) : (
                  <AlertCircle className="w-5 h-5 shrink-0 text-rose-400" />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono tracking-[0.22em] uppercase text-purple-200/75 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ada Lovelace"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white text-sm placeholder-white/30 focus:outline-none focus:border-purple-400"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono tracking-[0.22em] uppercase text-purple-200/75 mb-2">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ada@studio.io"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white text-sm placeholder-white/30 focus:outline-none focus:border-purple-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono tracking-[0.22em] uppercase text-purple-200/75 mb-2">
                  Project / Vision
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="3D Interactive Experience / Full-Stack Platform"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white text-sm placeholder-white/30 focus:outline-none focus:border-purple-400"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono tracking-[0.22em] uppercase text-purple-200/75 mb-2">
                  Message *
                </label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about the world or product you want to build..."
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white text-sm placeholder-white/30 focus:outline-none focus:border-purple-400 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status.loading}
                className="w-full inline-flex items-center justify-center gap-3 py-3.5 px-6 rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 text-white text-xs font-mono tracking-[0.22em] uppercase shadow-[0_0_35px_rgba(192,132,252,0.4)] hover:opacity-95 transition disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{status.loading ? 'Transmitting...' : 'Send Transmission'}</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </footer>
  );
}
