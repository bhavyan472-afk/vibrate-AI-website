import React, { useState } from 'react';
import { 
  Layout, 
  Layers, 
  Code2, 
  Sparkles, 
  ShoppingBag, 
  Compass, 
  ArrowUpRight, 
  Check, 
  TrendingUp,
  Zap
} from 'lucide-react';
import { AGENCY_SERVICES } from '../data/agencyData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout':
        return <Layout className="w-6 h-6" />;
      case 'Layers':
        return <Layers className="w-6 h-6" />;
      case 'Code2':
        return <Code2 className="w-6 h-6" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6" />;
      case 'ShoppingBag':
        return <ShoppingBag className="w-6 h-6" />;
      case 'Compass':
        return <Compass className="w-6 h-6" />;
      default:
        return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <section id="services" className="relative py-24 lg:py-32 bg-[#050505] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-[450px] h-[450px] bg-teal-500/10 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[1px] w-12 bg-cyan-400"></span>
            <span className="text-cyan-400 text-xs font-bold uppercase tracking-[0.3em]">
              Capabilities & Services
            </span>
            <span className="h-[1px] w-12 bg-cyan-400"></span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tighter bg-gradient-to-r from-white via-slate-100 to-gray-400 bg-clip-text text-transparent">
            What We Do
          </h2>

          <p className="mt-4 text-base sm:text-lg text-gray-400 max-w-2xl leading-relaxed">
            We merge strategic vision, high-touch design, and modern engineering to build bespoke digital solutions that define modern brands.
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {AGENCY_SERVICES.map((service: ServiceItem) => {
            const isHovered = activeCard === service.id;
            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                onMouseEnter={() => setActiveCard(service.id)}
                onMouseLeave={() => setActiveCard(null)}
                className={`relative group rounded-3xl p-7 lg:p-8 transition-all duration-300 flex flex-col justify-between bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-white/8 hover:shadow-[0_10px_30px_rgba(0,0,0,0.8)] backdrop-blur-md`}
              >
                {/* Popular Flag */}
                {service.popular && (
                  <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-teal-600 text-white font-mono text-[9px] font-bold uppercase tracking-widest shadow-md shadow-cyan-500/30">
                    Core Capability
                  </div>
                )}

                <div>
                  {/* Icon & Category */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 group-hover:border-cyan-400/60 flex items-center justify-center text-cyan-400 group-hover:text-cyan-300 group-hover:bg-cyan-400/20 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all duration-300">
                      {getServiceIcon(service.icon)}
                    </div>
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                      {service.category}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-display font-bold text-xl lg:text-2xl text-white group-hover:text-cyan-300 transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Deliverables Checklist */}
                  <div className="mt-6 pt-5 border-t border-white/5">
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">
                      Key Deliverables
                    </div>
                    <ul className="space-y-2">
                      {service.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                          <span className="w-4 h-4 rounded-full bg-cyan-400/15 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-2.5 h-2.5" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer: Metric & Action */}
                <div className="mt-8 pt-5 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-cyan-400">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>{service.highlightMetric}</span>
                  </div>

                  <button
                    id={`service-inquire-btn-${service.id}`}
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-gray-300 group-hover:text-cyan-400 uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
