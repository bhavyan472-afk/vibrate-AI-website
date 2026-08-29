import React, { useState } from 'react';
import { Search, Palette, Terminal, Rocket, Check, ArrowRight, Clock } from 'lucide-react';
import { PROCESS_STEPS } from '../data/agencyData';

export const ProcessSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'Search':
        return <Search className="w-5 h-5" />;
      case 'Palette':
        return <Palette className="w-5 h-5" />;
      case 'Terminal':
        return <Terminal className="w-5 h-5" />;
      case 'Rocket':
        return <Rocket className="w-5 h-5" />;
      default:
        return <Rocket className="w-5 h-5" />;
    }
  };

  return (
    <section id="process" className="relative py-24 lg:py-32 bg-[#050505] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[1px] w-12 bg-cyan-400"></span>
            <span className="text-cyan-400 text-xs font-bold uppercase tracking-[0.3em]">
              Structured Methodology
            </span>
            <span className="h-[1px] w-12 bg-cyan-400"></span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tighter bg-gradient-to-r from-white via-slate-100 to-gray-400 bg-clip-text text-transparent">
            How We Work
          </h2>

          <p className="mt-4 text-base sm:text-lg text-gray-400 max-w-2xl leading-relaxed">
            Our battle-tested four-phase framework guarantees precision, zero scope drift, and predictable, award-grade outcomes.
          </p>
        </div>

        {/* 4 Steps Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting horizontal line */}
          <div className="hidden lg:block absolute top-12 left-10 right-10 h-[1px] bg-gradient-to-r from-cyan-500/20 via-teal-500/30 to-cyan-500/20 pointer-events-none -z-0"></div>

          {PROCESS_STEPS.map((step, idx) => {
            const isSelected = activeStep === idx;
            return (
              <div
                key={step.number}
                id={`process-step-${step.number}`}
                onClick={() => setActiveStep(idx)}
                className={`relative z-10 rounded-3xl p-6 sm:p-7 transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white/10 border border-cyan-400/60 shadow-[0_0_25px_rgba(6,182,212,0.25)] scale-[1.02]'
                    : 'bg-white/5 hover:bg-white/8 border border-white/10 hover:border-cyan-400/40'
                } backdrop-blur-md`}
              >
                <div>
                  {/* Step Top Bar */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-gradient-to-r from-cyan-500 to-teal-600 text-white shadow-md shadow-cyan-500/40'
                          : 'bg-white/5 text-cyan-400 border border-white/10'
                      }`}>
                        {getStepIcon(step.icon)}
                      </div>
                      <span className="font-display font-black text-2xl text-cyan-400 font-mono">
                        {step.number}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 text-[10px] font-mono text-gray-400 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                      <Clock className="w-3 h-3 text-cyan-400" />
                      <span>{step.timeline}</span>
                    </div>
                  </div>

                  {/* Title & Phase */}
                  <h3 className="font-display font-bold text-2xl text-white">
                    {step.title}
                  </h3>
                  <div className="text-[10px] font-bold text-cyan-400 mt-1 uppercase tracking-widest">
                    {step.phase}
                  </div>

                  <p className="mt-4 text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Activities List */}
                  <div className="mt-6 pt-4 border-t border-white/5">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">
                      Key Activities
                    </div>
                    <ul className="space-y-2">
                      {step.activities.map((act, aIdx) => (
                        <li key={aIdx} className="flex items-start gap-2 text-xs text-gray-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Outputs Footer */}
                <div className="mt-6 pt-4 border-t border-white/5 flex flex-col gap-1.5">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    Core Output
                  </div>
                  <div className="text-xs font-semibold text-cyan-300 font-mono">
                    {step.outputs.join(' • ')}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
