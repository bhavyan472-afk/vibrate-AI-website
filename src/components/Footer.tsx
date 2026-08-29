import React, { useState, useEffect } from 'react';
import { ArrowUp, ArrowUpRight, Github, Twitter, Linkedin, Dribbble, Mail, Globe, Sparkles } from 'lucide-react';
import { AGENCY_SERVICES } from '../data/agencyData';

interface FooterProps {
  onSelectService: (service: string) => void;
  onOpenProjectModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectService, onOpenProjectModal }) => {
  const [sfTime, setSfTime] = useState('');
  const [londonTime, setLondonTime] = useState('');

  useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      setSfTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'America/Los_Angeles',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      );
      setLondonTime(
        now.toLocaleTimeString('en-GB', {
          timeZone: 'Europe/London',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      );
    };

    updateClocks();
    const interval = setInterval(updateClocks, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Selected Work', href: '#work' },
    { label: 'Why Choose Us', href: '#why-us' },
    { label: 'Our Process', href: '#process' },
    { label: 'About Studio', href: '#about' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-[#050505] text-gray-400 border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-white/10">
          {/* Column 1: Agency Brand & Description */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 p-[1px] shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                  <div className="w-full h-full bg-[#050505] rounded-full flex items-center justify-center">
                    <span className="font-display font-black text-lg bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent">
                      K
                    </span>
                  </div>
                </div>
                <span className="font-display font-bold text-xl tracking-wider text-white">
                  KROMA<span className="text-cyan-400 font-light ml-1 text-sm tracking-widest">DIGITAL</span>
                </span>
              </div>

              <p className="mt-4 text-sm text-gray-400 leading-relaxed max-w-sm">
                Award-winning digital experiences, high-performance websites, and transformative UI/UX design engineered for modern category leaders.
              </p>

              {/* Live Studio Time Zones */}
              <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-mono text-gray-400">
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                  <span>SF: <span className="text-gray-200">{sfTime || '09:30 AM'}</span></span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
                  <span>LON: <span className="text-gray-200">{londonTime || '05:30 PM'}</span></span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400/50 flex items-center justify-center text-gray-400 hover:text-cyan-300 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400/50 flex items-center justify-center text-gray-400 hover:text-cyan-300 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400/50 flex items-center justify-center text-gray-400 hover:text-cyan-300 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://dribbble.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400/50 flex items-center justify-center text-gray-400 hover:text-cyan-300 transition-colors"
                aria-label="Dribbble"
              >
                <Dribbble className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((item, idx) => (
                <li key={idx}>
                  <a
                    href={item.href}
                    className="text-sm text-gray-400 hover:text-cyan-400 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-white mb-4">
              Core Services
            </h3>
            <ul className="space-y-2.5">
              {AGENCY_SERVICES.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => onSelectService(s.title)}
                    className="text-sm text-gray-400 hover:text-cyan-400 transition-colors text-left cursor-pointer"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Inquiries & Newsletter */}
          <div className="lg:col-span-3 flex flex-col justify-between">
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-white mb-4">
                Direct Inquiries
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-3">
                Have an urgent project brief or enterprise RFP?
              </p>
              <a
                href="mailto:hello@kromadigital.agency"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:underline"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>hello@kromadigital.agency</span>
              </a>

              <div className="mt-6">
                <button
                  onClick={onOpenProjectModal}
                  className="w-full py-2.5 px-4 rounded-full bg-white/5 hover:bg-white/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Open Project Configurator</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-end">
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5 text-cyan-400" />
              </button>
            </div>
          </div>
        </div>

        {/* Copyright & Meta */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            © {new Date().getFullYear()} Kroma Digital Studio LLC. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-gray-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-gray-400 cursor-pointer">Security & Compliance</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
