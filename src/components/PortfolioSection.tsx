import React, { useState } from 'react';
import { ArrowUpRight, Sparkles, ExternalLink, Activity, Globe, Shield, Terminal, Zap } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/agencyData';
import { PortfolioProject } from '../types';

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Websites', 'UI/UX Design', 'Web Apps', 'E-Commerce', 'Brand & Strategy'];

  const filteredProjects = activeCategory === 'All'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  // Helper to render customized interactive visual preview cards for each project
  const renderProjectVisualMockup = (project: PortfolioProject) => {
    switch (project.id) {
      case 'novapay':
        return (
          <div className="relative w-full h-full bg-[#080D14] p-5 flex flex-col justify-between overflow-hidden">
            {/* Simulated UI App Header */}
            <div className="flex items-center justify-between pb-3 border-b border-teal-500/20">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-400"></span>
                <span className="text-xs font-mono font-bold text-white">NOVAPAY // GLOBAL LIQUIDITY</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30">
                LIVE 24/7 API
              </span>
            </div>

            {/* Visual Metric Chart Simulation */}
            <div className="my-4 grid grid-cols-3 gap-2">
              <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800">
                <div className="text-[9px] font-mono text-slate-400 uppercase">Volume 24h</div>
                <div className="text-sm font-bold text-teal-300 font-mono">$1.48B</div>
                <div className="text-[8px] text-emerald-400 font-mono">▲ +18.4%</div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800">
                <div className="text-[9px] font-mono text-slate-400 uppercase">Settlement</div>
                <div className="text-sm font-bold text-white font-mono">0.14s</div>
                <div className="text-[8px] text-teal-400 font-mono">Sub-second</div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800">
                <div className="text-[9px] font-mono text-slate-400 uppercase">Nodes</div>
                <div className="text-sm font-bold text-cyan-300 font-mono">142</div>
                <div className="text-[8px] text-cyan-400 font-mono">Global Mesh</div>
              </div>
            </div>

            {/* Glowing Liquidity Wave */}
            <div className="h-16 relative flex items-end justify-between gap-1 px-1">
              {[45, 62, 58, 85, 95, 78, 90, 100, 84, 92, 110, 125, 118, 140].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${(h / 140) * 100}%` }}
                  className="flex-1 bg-gradient-to-t from-teal-500/30 to-cyan-400 rounded-t-sm transition-all duration-300 group-hover:from-teal-400/50 group-hover:to-cyan-300"
                ></div>
              ))}
            </div>
          </div>
        );

      case 'aether-robotics':
        return (
          <div className="relative w-full h-full bg-[#070A0F] p-5 flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between pb-3 border-b border-cyan-500/20">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
                <span className="text-xs font-mono font-bold text-white">AETHER TELEMETRY HUD</span>
              </div>
              <span className="text-[10px] font-mono text-cyan-400">LATENCY: 4ms</span>
            </div>

            {/* Wireframe Spatial Node Grid */}
            <div className="relative my-3 flex-1 flex items-center justify-center">
              <div className="w-28 h-28 rounded-full border border-dashed border-teal-500/40 flex items-center justify-center animate-spin duration-[12000ms]">
                <div className="w-16 h-16 rounded-full border border-cyan-400/60 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-teal-400 animate-pulse"></div>
                </div>
              </div>
              <div className="absolute top-2 left-4 text-[9px] font-mono text-slate-400">
                [X: 142.8 | Y: 98.4 | Z: 12.0]
              </div>
              <div className="absolute bottom-2 right-4 text-[9px] font-mono text-teal-300">
                STATUS: AUTONOMOUS ACTIVE
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-2 border-t border-slate-800">
              <span>NEURAL SPATIAL ENGINE</span>
              <span className="text-cyan-300">SERIES B VALIDATED</span>
            </div>
          </div>
        );

      case 'luxe-maison':
        return (
          <div className="relative w-full h-full bg-[#0A0D12] p-5 flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="font-display tracking-[0.25em] text-xs font-bold text-slate-200">MAISON VANEAU</span>
              <span className="text-[10px] font-mono text-teal-400">PARIS FLAGSHIP</span>
            </div>

            {/* Editorial Showcase Simulation */}
            <div className="my-3 flex-1 flex items-center justify-between gap-3">
              <div className="w-1/2 h-full rounded-lg bg-gradient-to-tr from-slate-900 via-teal-950/40 to-slate-800 border border-slate-800 p-2 flex flex-col justify-end">
                <span className="text-[8px] font-mono text-slate-400 uppercase">Haute Collection</span>
                <span className="text-xs font-display font-bold text-white">Autumn 2025</span>
              </div>
              <div className="w-1/2 h-full flex flex-col justify-between">
                <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800">
                  <div className="text-[8px] font-mono text-slate-400">MOBILE CONVERSION</div>
                  <div className="text-sm font-bold text-teal-300 font-mono">+78%</div>
                </div>
                <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800">
                  <div className="text-[8px] font-mono text-slate-400">AOV GROWTH</div>
                  <div className="text-sm font-bold text-white font-mono">€840</div>
                </div>
              </div>
            </div>

            <div className="text-[10px] font-mono text-slate-400">
              HEADLESS SHOPIFY + BESPOKE THREE.JS PRODUCT VIEWER
            </div>
          </div>
        );

      case 'chronos-ai':
        return (
          <div className="relative w-full h-full bg-[#080B0E] p-5 flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="text-xs font-mono font-bold text-white">CHRONOS PREDICTIVE ENGINE</span>
              <span className="text-[10px] font-mono text-teal-400">96.2% RETENTION</span>
            </div>

            {/* Multi-Series Prediction Chart */}
            <div className="my-3 flex-1 flex flex-col justify-center gap-2">
              <div className="space-y-1">
                <div className="flex justify-between text-[9px] font-mono text-slate-400">
                  <span>ML Confidence</span>
                  <span className="text-teal-300">99.4%</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-teal-400 to-cyan-400 h-full w-[94%]"></div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[9px] font-mono text-slate-400">
                  <span>Supply Forecast</span>
                  <span className="text-cyan-300">Optimized</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full w-[82%]"></div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>ENTERPRISE TIME-SERIES</span>
              <span className="text-teal-300">D3.JS + FIGMA SYSTEM</span>
            </div>
          </div>
        );

      case 'solaria-energy':
        return (
          <div className="relative w-full h-full bg-[#060A0D] p-5 flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="text-xs font-mono font-bold text-white">SOLARIA CLEANTECH GRID</span>
              <span className="text-[10px] font-mono text-emerald-400">1.2M TONS CO2 LOGGED</span>
            </div>

            <div className="my-3 flex-1 flex items-center justify-between gap-3">
              <div className="p-3 rounded-xl bg-slate-900/80 border border-teal-500/20 flex-1">
                <div className="text-[9px] font-mono text-slate-400">MUNICIPAL PARTNERS</div>
                <div className="text-lg font-bold text-teal-300 font-mono">+195%</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex-1">
                <div className="text-[9px] font-mono text-slate-400">WEBBY NOMINEE</div>
                <div className="text-lg font-bold text-white font-mono">2024</div>
              </div>
            </div>

            <div className="text-[10px] font-mono text-slate-400">
              SUSTAINABLE INFRASTRUCTURE WEB EXPERIENCE
            </div>
          </div>
        );

      case 'prism-studio':
      default:
        return (
          <div className="relative w-full h-full bg-[#080C10] p-5 flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between pb-2 border-b border-cyan-500/20">
              <span className="text-xs font-mono font-bold text-white">PRISM SPATIAL AUDIO</span>
              <span className="text-[10px] font-mono text-cyan-400">FWA OF THE DAY</span>
            </div>

            {/* Audio Waveform Spectrum */}
            <div className="my-4 flex-1 flex items-center justify-center gap-1.5">
              {[30, 60, 90, 45, 100, 75, 40, 85, 95, 65, 35, 70, 90, 50].map((val, i) => (
                <div
                  key={i}
                  style={{ height: `${val}%` }}
                  className="w-1.5 bg-gradient-to-t from-teal-500 to-cyan-300 rounded-full animate-pulse"
                ></div>
              ))}
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>45K+ WAITLIST</span>
              <span className="text-cyan-300">WEB AUDIO API OS</span>
            </div>
          </div>
        );
    }
  };

  return (
    <section id="work" className="relative py-24 lg:py-32 bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-12 bg-cyan-400"></span>
              <span className="text-cyan-400 text-xs font-bold uppercase tracking-[0.3em]">
                Selected Work & Projects
              </span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tighter bg-gradient-to-r from-white via-slate-100 to-gray-400 bg-clip-text text-transparent">
              Selected Work
            </h2>
            <p className="mt-3 text-base sm:text-lg text-gray-400 max-w-xl">
              Explore our recent projects crafted for ambitious founders, high-growth startups, and category leaders.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-cyan-500 to-teal-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                    : 'bg-white/5 text-gray-400 hover:text-white border border-white/10 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`portfolio-card-${project.id}`}
              className="group relative rounded-3xl bg-white/5 border border-white/10 hover:border-cyan-400/50 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-black/90 backdrop-blur-md"
            >
              <div>
                {/* Visual Website Preview Mockup */}
                <div className="relative w-full h-[260px] sm:h-[300px] rounded-2xl overflow-hidden border border-white/10 bg-black shadow-inner group-hover:border-cyan-400/40 transition-colors duration-300">
                  {/* Browser top controls */}
                  <div className="h-7 bg-black/80 border-b border-white/10 px-3 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-white/20"></div>
                      <div className="w-2 h-2 rounded-full bg-white/20"></div>
                      <div className="w-2 h-2 rounded-full bg-white/20"></div>
                    </div>
                    <div className="text-[10px] font-mono text-gray-500 truncate max-w-[150px]">
                      https://{project.id}.nexus.live
                    </div>
                    <div className="w-2 h-2"></div>
                  </div>

                  {/* Mockup Canvas with subtle gradient overlay */}
                  <div className="w-full h-[calc(100%-28px)] relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 to-transparent pointer-events-none z-10"></div>
                    {renderProjectVisualMockup(project)}
                  </div>

                  {/* Category Pill Overlaid */}
                  <div className="absolute top-9 left-3 px-2.5 py-1 rounded-full bg-black/80 border border-white/10 text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400 backdrop-blur-md z-20">
                    {project.category}
                  </div>
                </div>

                {/* Project Info */}
                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest">
                      {project.client} • {project.year}
                    </span>
                    <h3 className="mt-1 font-display font-bold text-2xl text-white group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  {/* Primary Result Metric Badge */}
                  <div className="px-3 py-1.5 rounded-xl bg-cyan-400/10 border border-cyan-400/20 text-right shrink-0">
                    <div className="text-xs font-bold text-cyan-400 font-mono">
                      {project.results[0].value}
                    </div>
                    <div className="text-[9px] text-gray-400 font-mono">
                      {project.results[0].label}
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-sm text-gray-400 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack Pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 3).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-mono text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="px-2 py-0.5 rounded-lg bg-white/5 text-[10px] font-mono text-gray-500">
                      +{project.techStack.length - 3}
                    </span>
                  )}
                </div>
              </div>

              {/* View Case Study Link Button */}
              <div className="mt-6 pt-5 border-t border-white/5 flex items-center justify-between">
                <button
                  id={`view-case-study-btn-${project.id}`}
                  onClick={() => onSelectProject(project)}
                  className="group/btn inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 hover:text-cyan-300 cursor-pointer"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </button>

                <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500">
                  {project.results[1]?.value} {project.results[1]?.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
