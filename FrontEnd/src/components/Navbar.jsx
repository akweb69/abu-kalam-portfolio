import React, { useState, useEffect } from 'react';
import BrandLogo from './BrandLogo';
import { Menu, X } from 'lucide-react';

export default function Navbar({ onOpenContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNav = (e, item) => {
    e.preventDefault();
    setMobileOpen(false);
    if (item.label === 'Contact' && onOpenContact) {
      const footerEl = document.querySelector('#contact');
      if (footerEl) {
        footerEl.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    const el = document.querySelector(item.href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center transition-all duration-500 border-0 ${
        scrolled
          ? 'bg-[#06050c]/85 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1600px] w-full mx-auto px-6 sm:px-10 lg:px-16 flex items-center justify-between">
        {/* Top-Left Minimal Logo */}
        <a
          href="#home"
          onClick={(e) => handleNav(e, { label: 'Home', href: '#home' })}
          className="focus:outline-none"
        >
          <BrandLogo />
        </a>

        {/* Top-Right Minimal Navigation: Home / Work / About / Contact */}
        <nav className="hidden md:flex items-center gap-10 lg:gap-12">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNav(e, item)}
              className="relative text-xs sm:text-[13px] font-medium tracking-[0.18em] uppercase text-white/75 hover:text-white transition-colors duration-300 py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-gradient-to-r after:from-purple-300 after:to-pink-400 hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2.5 rounded-full bg-white/5 border border-white/10 text-white/80 hover:text-white transition"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden mx-6 mt-4 p-6 rounded-2xl cinematic-card flex flex-col gap-4">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNav(e, item)}
              className="text-sm font-medium tracking-[0.2em] uppercase text-white/80 hover:text-purple-300 py-2 border-b border-white/5 last:border-none"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
