import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sparkles, Code2 } from 'lucide-react';

interface NavbarProps {
  onOpenProjectModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenProjectModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Track active section
      const sections = ['home', 'services', 'work', 'why-us', 'process', 'about', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 180;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Work', href: '#work', id: 'work' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Process', href: '#process', id: 'process' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#050505]/90 backdrop-blur-xl border-b border-white/10 py-3.5 shadow-2xl shadow-black/80'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Agency Logo */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="group flex items-center gap-2.5 text-white focus:outline-none"
              id="agency-logo"
            >
              <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-teal-600 flex items-center justify-center font-bold text-black text-base shadow-lg shadow-cyan-500/20 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.5)] transition-all">
                K
              </div>
              <div className="flex flex-col">
                <span className="font-display text-xl font-bold tracking-tighter uppercase text-white">
                  KROMA<span className="text-cyan-400 font-light ml-1 text-sm tracking-widest">DIGITAL</span>
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8 text-xs font-medium uppercase tracking-widest text-gray-400">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    id={`nav-link-${link.id}`}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'text-cyan-400 font-bold'
                        : 'hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Right Action / CTA */}
            <div className="hidden sm:flex items-center gap-4">
              <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-gray-400">
                <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_cyan]"></div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Open for new projects</span>
              </div>
              <button
                id="navbar-start-project-btn"
                onClick={onOpenProjectModal}
                className="bg-white/5 border border-white/10 backdrop-blur-md px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all duration-300 active:scale-95 cursor-pointer"
              >
                Start a Project
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex md:hidden items-center gap-2">
              <button
                id="mobile-start-project-btn"
                onClick={onOpenProjectModal}
                className="bg-gradient-to-r from-cyan-500 to-teal-600 text-white px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider"
              >
                Start
              </button>
              <button
                id="mobile-menu-toggle-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-white focus:outline-none"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-cyan-400" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden bg-[#050505]/98 backdrop-blur-2xl pt-24 px-6 pb-8 flex flex-col justify-between border-b border-white/10 animate-in fade-in duration-200">
          <div className="flex flex-col gap-3">
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-cyan-400 mb-2">Navigation</div>
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`flex items-center justify-between py-3 px-4 rounded-2xl text-base font-bold uppercase tracking-wider transition-all ${
                  activeSection === link.id
                    ? 'bg-white/10 text-cyan-400 border border-white/15'
                    : 'text-gray-300 hover:bg-white/5'
                }`}
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-4 h-4 text-cyan-400 opacity-60" />
              </a>
            ))}
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_cyan]"></div>
              <span>Open for high-impact Q3/Q4 projects</span>
            </div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenProjectModal();
              }}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-600 text-white font-bold uppercase tracking-wider text-xs shadow-[0_0_20px_rgba(6,182,212,0.4)]"
            >
              Start a Project
            </button>
          </div>
        </div>
      )}
    </>
  );
};
