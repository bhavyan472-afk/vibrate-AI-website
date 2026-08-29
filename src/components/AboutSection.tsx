import React from 'react';
import { Sparkles, Terminal, Code, HeartHandshake, Eye, Award, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { AWARDS } from '../data/agencyData';

interface AboutSectionProps {
  onOpenProjectModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenProjectModal }) => {
  const principles = [
    {
      title: 'Design as a Strategic Multiplier',
      description: 'We reject arbitrary visual decoration. Every component, color nuance, and micro-interaction is intentionally engineered to build brand equity and user trust.',
      icon: 'Eye',
    },
    {
      title: 'Performance Is a Feature',
      description: 'A gorgeous website that takes 4 seconds to load is a failed website. We build on modern clean stacks that load instantaneously worldwide.',
      icon: 'Terminal',
    },
    {
      title: 'Partner-Level Collaboration',
      description: 'We work with a select cohort of clients each quarter, giving your mission executive-level design and engineering attention from start to finish.',
      icon: 'HeartHandshake',
    },
  ];

  return (
    <section id="about" className="relative py-24 lg:py-32 bg-[#050505] overflow-hidden">
      {/* Glow aura */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[550px] h-[550px] bg-cyan-500/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual Studio Card with Team/Tech Culture & Award Showcase */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative rounded-3xl bg-white/5 border border-white/10 hover:border-cyan-400/50 p-7 shadow-2xl shadow-black/80 backdrop-blur-md transition-all duration-300">
              {/* Top Studio Badge */}
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]"></span>
                  <span className="font-mono text-xs font-bold text-white uppercase tracking-widest">
                    STUDIO DNA & PHILOSOPHY
                  </span>
                </div>
                <span className="text-[10px] font-bold text-cyan-400 font-mono">EST. 2021</span>
              </div>

              {/* Core Metrics */}
              <div className="my-6 grid grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Headquarters</div>
                  <div className="text-sm font-bold text-white font-mono mt-1">San Francisco • London</div>
                  <div className="text-[10px] text-cyan-400 font-mono mt-0.5">Global Distributed Studio</div>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Tech Foundation</div>
                  <div className="text-sm font-bold text-cyan-300 font-mono mt-1">React 19 • TypeScript</div>
                  <div className="text-[10px] text-gray-400 font-mono mt-0.5">Tailwind • Motion</div>
                </div>
              </div>

              {/* Awards Listing */}
              <div className="p-4 rounded-2xl bg-white/5 border border-cyan-400/20">
                <div className="flex items-center gap-2 text-xs font-mono uppercase font-bold text-cyan-400 mb-3 tracking-wider">
                  <Award className="w-4 h-4 text-cyan-400" />
                  <span>Industry Recognition</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {AWARDS.map((award, i) => (
                    <div key={i} className="text-xs">
                      <span className="font-bold text-gray-200">{award.title}: </span>
                      <span className="text-cyan-400 font-mono text-[11px]">{award.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Quote Pill */}
              <div className="mt-6 pt-5 border-t border-white/10 text-xs text-gray-400 italic">
                “We don't build websites for algorithms. We build visceral digital experiences that humans fall in love with.”
              </div>
            </div>
          </div>

          {/* Right Column: Headline, Narrative & Principles */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-start text-left">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-12 bg-cyan-400"></span>
              <span className="text-cyan-400 text-xs font-bold uppercase tracking-[0.3em]">
                About Kroma Digital
              </span>
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tighter bg-gradient-to-r from-white via-slate-100 to-gray-400 bg-clip-text text-transparent leading-tight">
              Designing the Future of the Web.
            </h2>

            <p className="mt-6 text-base sm:text-lg text-gray-400 leading-relaxed">
              We are an elite creative technology and digital design studio. We combine high-level strategic thinking, avant-garde visual artistry, human-centric UX, and cutting-edge engineering to create websites that look stunning and generate undeniable business results.
            </p>

            {/* 3 Core Principles */}
            <div className="mt-8 space-y-4 w-full">
              {principles.map((pr, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400/40 hover:bg-white/8 transition-all flex items-start gap-4"
                >
                  <div className="w-9 h-9 rounded-xl bg-cyan-400/10 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-white">
                      {pr.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400 mt-1 leading-relaxed">
                      {pr.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Action */}
            <div className="mt-8 pt-4">
              <button
                onClick={onOpenProjectModal}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 hover:text-cyan-300 group cursor-pointer"
              >
                <span>Learn about our design sprint model</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
