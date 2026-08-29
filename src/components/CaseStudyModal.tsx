import React, { useEffect } from 'react';
import { X, ArrowUpRight, CheckCircle2, TrendingUp, Cpu, Calendar, User, ExternalLink, Sparkles } from 'lucide-react';
import { PortfolioProject } from '../types';

interface CaseStudyModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onStartProjectWithStack: (projectName: string) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onStartProjectWithStack,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 overflow-y-auto bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      {/* Backdrop click */}
      <div className="fixed inset-0" onClick={onClose}></div>

      {/* Modal Container */}
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#050505] border border-cyan-400/30 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl shadow-black/90 z-10 text-gray-100 backdrop-blur-md"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar with Close Button */}
        <div className="flex items-center justify-between pb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 font-mono text-[10px] uppercase tracking-wider font-bold">
              {project.category}
            </span>
            <span className="text-xs font-mono text-gray-400">
              Launch Year: {project.year}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400/40 text-gray-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Project Header */}
        <div className="mt-6">
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tighter bg-gradient-to-r from-white via-slate-100 to-gray-400 bg-clip-text text-transparent">
            {project.title}
          </h2>
          <p className="mt-2 text-lg text-cyan-300 font-medium">
            {project.subtitle}
          </p>
          <p className="mt-4 text-base text-gray-300 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Highlighted Results Grid */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-white/5 border border-white/10">
          {project.results.map((res, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-display font-black text-cyan-300">
                {res.value}
              </span>
              <span className="text-xs font-mono text-gray-400 mt-1">
                {res.label}
              </span>
            </div>
          ))}
        </div>

        {/* Deep Dive: Challenge & Solution */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-rose-400 flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              The Challenge
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              {project.challenge}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-cyan-400/30">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-cyan-400 flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
              The Solution & Architecture
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Deliverables & Stack */}
        <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">
              Key Deliverables
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.deliverables.map((del, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  {del}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-xs font-mono text-cyan-300 flex items-center gap-1.5"
                >
                  <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* CTA in Modal */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono text-gray-400">Want similar results for your business?</span>
            <div className="text-sm font-semibold text-white">Let’s engineer your custom digital experience.</div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-white cursor-pointer"
            >
              Close Story
            </button>
            <button
              onClick={() => {
                onClose();
                onStartProjectWithStack(project.title);
              }}
              className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-teal-600 text-white font-bold text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Start Similar Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
