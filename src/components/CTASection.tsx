import React from 'react';
import { ArrowUpRight, Sparkles, MessageCircle, Calendar } from 'lucide-react';

interface CTASectionProps {
  onOpenProjectModal: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onOpenProjectModal }) => {
  return (
    <section className="relative py-20 lg:py-28 bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Massive Glowing Teal Gradient Aura */}
        <div className="relative rounded-3xl p-10 sm:p-14 lg:p-20 bg-white/5 border border-cyan-400/30 shadow-2xl shadow-black/90 overflow-hidden text-center backdrop-blur-md">
          {/* Inner ambient light gradient */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-500/15 rounded-full blur-[100px] pointer-events-none -z-0"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
            {/* Top pill */}
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[1px] w-12 bg-cyan-400"></span>
              <span className="text-cyan-400 text-xs font-bold uppercase tracking-[0.3em]">
                Start Your Transformation
              </span>
              <span className="h-[1px] w-12 bg-cyan-400"></span>
            </div>

            {/* Headline */}
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tighter bg-gradient-to-r from-white via-slate-100 to-gray-400 bg-clip-text text-transparent leading-tight">
              Have a Project in Mind?
            </h2>

            {/* Supporting text */}
            <p className="mt-6 text-lg sm:text-xl text-gray-300 font-normal leading-relaxed max-w-2xl">
              Let's turn your idea into a digital experience people remember.
            </p>

            {/* CTA Button */}
            <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
              <button
                id="cta-section-lets-talk-btn"
                onClick={onOpenProjectModal}
                className="group relative inline-flex items-center justify-center gap-3 px-9 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-teal-600 text-white font-bold text-xs uppercase tracking-widest shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] hover:from-cyan-400 hover:to-teal-500 transition-all duration-300 active:scale-95 cursor-pointer"
              >
                <span>Let's Talk</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-xs font-bold uppercase tracking-wider border border-white/10 hover:border-cyan-400/40 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-cyan-400" />
                <span>Direct Estimation Form</span>
              </a>
            </div>

            {/* Trust Footer */}
            <div className="mt-8 text-[11px] font-mono text-gray-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(6,182,212,0.8)]"></span>
              <span>Available for high-impact Q3/Q4 engagements • NDA guaranteed</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
