import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, ArrowRight, Sparkles, Clock, DollarSign, Layers } from 'lucide-react';
import { ContactFormData } from '../types';

interface ProjectPlannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
  initialProjectContext?: string;
}

export const ProjectPlannerModal: React.FC<ProjectPlannerModalProps> = ({
  isOpen,
  onClose,
  initialService,
  initialProjectContext,
}) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    company: '',
    projectType: initialService || 'Web Design',
    budget: '$25k – $50k',
    timeline: '1 – 2 months',
    message: initialProjectContext ? `Interested in building something similar to ${initialProjectContext}. ` : '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, projectType: initialService }));
    }
  }, [initialService]);

  useEffect(() => {
    if (initialProjectContext) {
      setFormData((prev) => ({
        ...prev,
        message: `We would love to discuss a project inspired by ${initialProjectContext}. `,
      }));
    }
  }, [initialProjectContext]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const projectTypes = [
    'Web Design',
    'UI/UX Design',
    'Web Development',
    'Landing Pages',
    'E-commerce',
    'Brand & Strategy',
  ];

  const budgetOptions = [
    '< $15k',
    '$15k – $25k',
    '$25k – $50k',
    '$50k – $100k',
    '$100k+',
  ];

  const timelineOptions = [
    'Urgent (< 3 wks)',
    '1 – 2 months',
    '2 – 4 months',
    'Flexible',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg('Please complete your name, email and project brief.');
      return;
    }

    if (!formData.email.includes('@') || !formData.email.includes('.')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      {/* Backdrop */}
      <div className="fixed inset-0" onClick={onClose}></div>

      {/* Modal Card */}
      <div 
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-[#050505] border border-cyan-400/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/90 z-10 text-gray-100 backdrop-blur-md"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-cyan-400"></span>
            <span className="text-cyan-400 text-xs font-bold uppercase tracking-[0.2em]">
              Project Scope Planner
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400/40 text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="py-12 text-center flex flex-col items-center justify-center animate-in fade-in zoom-in duration-300">
            <div className="w-16 h-16 rounded-full bg-cyan-400/20 border border-cyan-400 flex items-center justify-center text-cyan-300 mb-5 shadow-xl shadow-cyan-400/30">
              <CheckCircle2 className="w-8 h-8 text-cyan-400" />
            </div>
            <h3 className="font-display font-bold text-2xl text-white">
              Project Request Sent!
            </h3>
            <p className="mt-3 text-gray-300 text-sm max-w-md">
              Thank you, <span className="text-cyan-300 font-semibold">{formData.name}</span>. Our design director will review your requirements for <span className="text-cyan-300 font-mono">{formData.projectType}</span> and email you directly at <span className="text-cyan-300 font-mono">{formData.email}</span>.
            </p>

            <button
              onClick={handleReset}
              className="mt-8 px-6 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-teal-600 text-white font-bold text-xs uppercase tracking-wider cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.4)]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                {errorMsg}
              </div>
            )}

            {/* Step 1: Service */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">
                Select Primary Need:
              </label>
              <div className="flex flex-wrap gap-2">
                {projectTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFormData({ ...formData, projectType: type })}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      formData.projectType === type
                        ? 'bg-gradient-to-r from-cyan-500 to-teal-600 text-white shadow-sm shadow-cyan-500/30'
                        : 'bg-black/50 border border-white/10 text-gray-400 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Name, Email, Company */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-black/50 border border-white/10 focus:border-cyan-400 focus:outline-none text-white text-sm placeholder-gray-600"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-black/50 border border-white/10 focus:border-cyan-400 focus:outline-none text-white text-sm placeholder-gray-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
                Company Name or Website URL
              </label>
              <input
                type="text"
                placeholder="e.g. Acme Corp"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-black/50 border border-white/10 focus:border-cyan-400 focus:outline-none text-white text-sm placeholder-gray-600"
              />
            </div>

            {/* Budget & Timeline */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1.5">
                  Budget Tier
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {budgetOptions.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setFormData({ ...formData, budget: b })}
                      className={`px-2.5 py-1 rounded-full text-xs font-mono transition-all cursor-pointer ${
                        formData.budget === b
                          ? 'bg-cyan-400/20 text-cyan-300 border border-cyan-400/50'
                          : 'bg-black/50 border border-white/10 text-gray-400'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1.5">
                  Desired Timeline
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {timelineOptions.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setFormData({ ...formData, timeline: t })}
                      className={`px-2.5 py-1 rounded-full text-xs font-mono transition-all cursor-pointer ${
                        formData.timeline === t
                          ? 'bg-cyan-400/20 text-cyan-300 border border-cyan-400/50'
                          : 'bg-black/50 border border-white/10 text-gray-400'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
                Tell us about your objectives *
              </label>
              <textarea
                rows={3}
                required
                placeholder="Give us a brief overview of your goals, target launch dates, or links to references..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-black/50 border border-white/10 focus:border-cyan-400 focus:outline-none text-white text-sm placeholder-gray-600 resize-none"
              ></textarea>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-teal-600 text-white font-bold text-xs uppercase tracking-widest shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] hover:from-cyan-400 hover:to-teal-500 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  Processing...
                </span>
              ) : (
                <>
                  <span>Submit Project Brief</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
