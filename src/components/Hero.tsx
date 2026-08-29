import React from 'react';
import { ArrowUpRight, Sparkles, ShieldCheck, Zap, Award, ChevronDown, CheckCircle2 } from 'lucide-react';
import { InteractiveDigitalCanvas } from './InteractiveDigitalCanvas';
import { CLIENT_LOGOS, AWARDS } from '../data/agencyData';

interface HeroProps {
  onOpenProjectModal: () => void;
  onViewWorkClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenProjectModal, onViewWorkClick }) => {
  return (
    <section id="home" className="relative min-h-[92vh] pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden flex flex-col justify-between">
      {/* Background Ambient Glow & Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-to-br from-cyan-500/10 via-teal-500/10 to-transparent rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse duration-[8000ms]"></div>
      <div className="absolute -top-20 -left-20 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-0 w-[400px] h-[400px] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* 2-Column Hero Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Headlines, Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            {/* Artistic Flair Eyebrow */}
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-12 bg-cyan-400"></span>
              <span className="text-cyan-400 text-xs font-bold uppercase tracking-[0.3em]">
                Premium Digital Agency
              </span>
            </div>

            {/* Headline with High-Contrast Gradient & Italic Flair */}
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] tracking-tighter leading-[1.05] mb-6 bg-gradient-to-r from-white via-slate-100 to-gray-400 bg-clip-text text-transparent">
              We Build Digital<br />
              Experiences That<br />
              <span className="italic font-light bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent">Stand Out.</span>
            </h1>

            <p className="text-base sm:text-lg text-gray-400 max-w-xl mb-10 leading-relaxed font-normal">
              We combine strategy, high-performance engineering, and elite design to create websites and platforms that define modern category leaders.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <button
                id="hero-start-project-cta"
                onClick={onOpenProjectModal}
                className="bg-gradient-to-r from-cyan-500 to-teal-600 px-8 py-4 rounded-xl font-bold flex items-center gap-2.5 text-white text-sm sm:text-base hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:scale-[1.02] active:scale-98 transition-all duration-300 cursor-pointer shadow-lg shadow-cyan-500/20"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                id="hero-view-work-cta"
                onClick={onViewWorkClick}
                className="px-8 py-4 rounded-xl font-bold border border-white/10 bg-white/5 hover:bg-white/10 text-white text-sm sm:text-base backdrop-blur-md transition-all duration-300 cursor-pointer flex items-center gap-2"
              >
                <span>View Our Work</span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              </button>
            </div>

            {/* Key Metrics Strip (From Theme) */}
            <div className="mt-12 grid grid-cols-3 gap-6 sm:gap-10 pt-8 border-t border-white/10 w-full max-w-xl">
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-cyan-400 font-display tracking-tight">50+</div>
                <div className="text-[10px] uppercase tracking-widest text-gray-400 mt-1 font-bold">Projects Delivered</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-cyan-400 font-display tracking-tight">98%</div>
                <div className="text-[10px] uppercase tracking-widest text-gray-400 mt-1 font-bold">Client Retention</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-cyan-400 font-display tracking-tight">05+</div>
                <div className="text-[10px] uppercase tracking-widest text-gray-400 mt-1 font-bold">Years Experience</div>
              </div>
            </div>
          </div>

          {/* Right Column: Abstract 3D Digital Technology Interactive Showcase */}
          <div className="lg:col-span-5 relative w-full flex items-center justify-center">
            {/* Visual Glass Container with rounded-3xl and border-white/10 */}
            <div className="relative w-full aspect-square max-w-[480px] lg:max-w-none rounded-3xl bg-white/5 border border-white/10 p-2.5 shadow-2xl shadow-black/90 overflow-hidden backdrop-blur-md group hover:border-cyan-400/40 transition-all duration-500">
              {/* Top Bar with Simulated Window Controls */}
              <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-black/40 rounded-t-2xl">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                </div>
                <div className="text-[10px] font-mono text-gray-400 uppercase tracking-widest flex items-center gap-1.5 font-bold">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_cyan]"></span>
                  <span>LIVE 3D NODE VIEWPORT</span>
                </div>
                <div className="text-[10px] font-mono text-cyan-400/90 font-bold">
                  WebGL 2.0
                </div>
              </div>

              {/* Interactive Canvas */}
              <div className="relative w-full h-[320px] sm:h-[380px] lg:h-[400px]">
                <InteractiveDigitalCanvas />
              </div>

              {/* Floating Overlay Badge: Real-time Metric */}
              <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-black/75 border border-white/10 backdrop-blur-md flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-400/10 text-cyan-400 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white tracking-tight">Ultra-Responsive Architecture</div>
                    <div className="text-[10px] text-cyan-400/80 font-mono">React 19 + GPU Motion + Tailwind</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-cyan-400 font-mono">0.38s</div>
                  <div className="text-[9px] text-gray-400 font-mono uppercase font-semibold">LCP Speed</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Client Logos / Trust Brand Ticker */}
        <div className="mt-16 sm:mt-20 pt-8 border-t border-white/5">
          <div className="text-center sm:text-left mb-5">
            <span className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-bold">
              Trusted by category-defining innovators & high-growth leaders
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4">
            {CLIENT_LOGOS.map((client, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center py-3.5 px-3 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400/40 hover:bg-white/10 backdrop-blur-sm transition-all duration-300 group"
              >
                <span className="font-display font-bold text-sm text-gray-300 group-hover:text-cyan-300 transition-colors">
                  {client.name}
                </span>
                <span className="text-[10px] text-gray-400 font-mono group-hover:text-teal-400 transition-colors">
                  {client.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
