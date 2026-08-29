import React from 'react';
import { 
  Target, 
  Smartphone, 
  Zap, 
  Cpu, 
  ShieldCheck, 
  CheckCircle2, 
  TrendingUp, 
  Gauge,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { AGENCY_STATS, WHY_CHOOSE_US_CARDS } from '../data/agencyData';

interface WhyChooseUsProps {
  onOpenProjectModal: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenProjectModal }) => {
  const getFeatureIcon = (iconName: string) => {
    switch (iconName) {
      case 'Target':
        return <Target className="w-5 h-5" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5" />;
      case 'Zap':
        return <Zap className="w-5 h-5" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section id="why-us" className="relative py-24 lg:py-32 bg-[#050505] overflow-hidden">
      {/* Background glow orb */}
      <div className="absolute top-1/3 right-0 w-[550px] h-[550px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Statistics Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-20">
          {AGENCY_STATS.map((stat, idx) => (
            <div
              key={idx}
              className="relative p-6 sm:p-7 rounded-3xl bg-white/5 border border-white/10 hover:border-cyan-400/50 backdrop-blur-md transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="w-2 h-2 rounded-full bg-cyan-400 group-hover:scale-125 transition-transform shadow-[0_0_8px_rgba(6,182,212,0.6)]"></span>
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">0{idx + 1}</span>
              </div>
              <div>
                <div className="font-display font-bold text-4xl sm:text-5xl tracking-tighter bg-gradient-to-r from-white via-slate-100 to-gray-400 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm font-bold text-white">
                  {stat.label}
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  {stat.sublabel}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Section Headline */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[1px] w-12 bg-cyan-400"></span>
            <span className="text-cyan-400 text-xs font-bold uppercase tracking-[0.3em]">
              Uncompromising Quality
            </span>
            <span className="h-[1px] w-12 bg-cyan-400"></span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tighter bg-gradient-to-r from-white via-slate-100 to-gray-400 bg-clip-text text-transparent">
            Why Visionary Brands Choose Us
          </h2>

          <p className="mt-4 text-base sm:text-lg text-gray-400 leading-relaxed">
            We don’t rely on generic templates or surface-level aesthetics. We build strategic, high-speed digital infrastructure designed to compound your market advantage.
          </p>
        </div>

        {/* 6 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {WHY_CHOOSE_US_CARDS.map((card, idx) => (
            <div
              key={idx}
              id={`why-us-card-${idx}`}
              className="group relative p-7 rounded-3xl bg-white/5 hover:bg-white/8 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 flex flex-col justify-between backdrop-blur-md"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 group-hover:bg-cyan-400/20 group-hover:text-cyan-300 flex items-center justify-center transition-colors">
                    {getFeatureIcon(card.icon)}
                  </div>
                  <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
                    {card.metric}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-white group-hover:text-cyan-300 transition-colors">
                  {card.title}
                </h3>

                <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                  {card.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-gray-400">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Benchmark Verified</span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              </div>
            </div>
          ))}
        </div>

        {/* Performance Benchmark Callout Card */}
        <div className="mt-12 p-8 rounded-3xl bg-white/5 border border-cyan-400/30 backdrop-blur-md flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="w-20 h-20 rounded-2xl bg-cyan-400/10 border border-cyan-400/30 flex flex-col items-center justify-center shrink-0">
              <span className="text-2xl font-black font-mono text-cyan-300">99</span>
              <span className="text-[9px] font-mono text-gray-400 uppercase">LIGHTHOUSE</span>
            </div>
            <div>
              <h4 className="font-display font-bold text-xl text-white">
                Industry-Leading Performance Benchmarks
              </h4>
              <p className="mt-1 text-sm text-gray-400 max-w-xl">
                Every site we launch passes rigorous Core Web Vitals audits with sub-second First Contentful Paint and near-zero cumulative layout shift.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenProjectModal}
            className="shrink-0 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-400 hover:to-teal-500 text-white font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(6,182,212,0.4)] flex items-center gap-2 cursor-pointer transition-all active:scale-95"
          >
            <span>Audit Your Existing Site</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
