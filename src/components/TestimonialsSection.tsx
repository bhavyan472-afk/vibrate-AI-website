import React from 'react';
import { Star, Quote, CheckCircle2, TrendingUp } from 'lucide-react';
import { TESTIMONIALS } from '../data/agencyData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="relative py-24 lg:py-32 bg-[#050505] overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[1px] w-12 bg-cyan-400"></span>
            <span className="text-cyan-400 text-xs font-bold uppercase tracking-[0.3em]">
              Client Perspectives
            </span>
            <span className="h-[1px] w-12 bg-cyan-400"></span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tighter bg-gradient-to-r from-white via-slate-100 to-gray-400 bg-clip-text text-transparent">
            What Our Clients Say
          </h2>

          <p className="mt-4 text-base sm:text-lg text-gray-400 max-w-2xl leading-relaxed">
            Real feedback from visionary founders, CMOs, and product leaders who trusted us with their most critical digital initiatives.
          </p>
        </div>

        {/* 3 Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              id={`testimonial-card-${t.id}`}
              className="group relative rounded-3xl bg-white/5 border border-white/10 hover:border-cyan-400/50 p-7 lg:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-black/80 backdrop-blur-md"
            >
              <div>
                {/* Rating & Result Pill */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-cyan-400 text-cyan-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase text-cyan-300 bg-cyan-400/15 border border-cyan-400/30 px-2.5 py-0.5 rounded-full">
                    {t.result}
                  </span>
                </div>

                {/* Quote */}
                <p className="text-sm sm:text-base text-gray-200 leading-relaxed italic">
                  “{t.quote}”
                </p>
              </div>

              {/* Author & Verification */}
              <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-4">
                <img
                  src={t.avatar}
                  alt={t.author}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border-2 border-cyan-400/40 shrink-0"
                />
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span className="font-display font-bold text-sm text-white">
                      {t.author}
                    </span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  </div>
                  <span className="text-xs text-gray-400">
                    {t.role}, <span className="text-gray-200 font-medium">{t.company}</span>
                  </span>
                  <span className="text-[10px] font-mono text-gray-500 mt-0.5">
                    Project: {t.verifiedProject}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
