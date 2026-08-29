import React, { useState } from 'react';
import { Send, CheckCircle2, Sparkles, ArrowUpRight, MessageSquare, ShieldCheck, Mail, Clock, Phone } from 'lucide-react';
import { ContactFormData } from '../types';

interface ContactSectionProps {
  initialService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialService }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    company: '',
    projectType: initialService || 'Web Design',
    budget: '$25k – $50k',
    timeline: '1 – 2 months',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const projectTypes = [
    'Web Design',
    'UI/UX Design',
    'Web Development',
    'Landing Pages',
    'E-commerce',
    'Brand & Strategy',
  ];

  const budgetTiers = [
    '< $15k',
    '$15k – $25k',
    '$25k – $50k',
    '$50k – $100k',
    '$100k+',
  ];

  const timelineOptions = [
    'Urgent (< 3 weeks)',
    '1 – 2 months',
    '2 – 4 months',
    'Flexible / Ongoing',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg('Please fill in your name, email, and project details.');
      return;
    }

    if (!formData.email.includes('@') || !formData.email.includes('.')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);

    // Simulate reliable async submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      email: '',
      company: '',
      projectType: 'Web Design',
      budget: '$25k – $50k',
      timeline: '1 – 2 months',
      message: '',
    });
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-[#050505] border-t border-white/5 overflow-hidden">
      {/* Glowing Gradient Backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] bg-cyan-500/10 rounded-full blur-[150px] pointer-events-none -z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Contact Info & Guarantees */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-12 bg-cyan-400"></span>
                <span className="text-cyan-400 text-xs font-bold uppercase tracking-[0.3em]">
                  Project Inquiry
                </span>
              </div>

              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tighter bg-gradient-to-r from-white via-slate-100 to-gray-400 bg-clip-text text-transparent leading-tight">
                Let's Build Something Exceptional.
              </h2>

              <p className="mt-4 text-base sm:text-lg text-gray-400 leading-relaxed">
                Tell us about your product goals, timeline, and vision. We’ll review your inquiry and schedule a high-bandwidth strategy discovery call within 24 hours.
              </p>

              {/* Direct Info Pills */}
              <div className="mt-8 space-y-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-400/10 text-cyan-400 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Direct Studio Email</div>
                    <div className="text-sm font-semibold text-white font-mono">hello@kromadigital.agency</div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-400/10 text-cyan-400 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Response Time</div>
                    <div className="text-sm font-semibold text-white font-mono">&lt; 24 Hours Guaranteed</div>
                  </div>
                </div>
              </div>

              {/* Agency Guarantees */}
              <div className="mt-8 pt-6 border-t border-white/10 space-y-2.5 text-xs text-gray-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Strict NDA and Intellectual Property protection</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Fixed scope proposals with zero surprise billing</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Direct Slack / Discord channel with lead engineers</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Working Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white/5 border border-white/10 hover:border-cyan-400/40 p-7 sm:p-9 shadow-2xl shadow-black/80 backdrop-blur-md transition-all duration-300">
              {isSubmitted ? (
                <div className="py-12 px-4 text-center flex flex-col items-center justify-center animate-in fade-in zoom-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-cyan-400/20 border border-cyan-400 flex items-center justify-center text-cyan-300 mb-6 shadow-xl shadow-cyan-400/30">
                    <CheckCircle2 className="w-8 h-8 text-cyan-400" />
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                    Inquiry Received!
                  </h3>
                  <p className="mt-3 text-gray-300 text-sm sm:text-base max-w-md">
                    Thank you, <span className="text-cyan-300 font-semibold">{formData.name}</span>. Our partners are reviewing your <span className="text-cyan-300 font-mono font-medium">{formData.projectType}</span> brief and will reach out to <span className="text-cyan-300 font-mono">{formData.email}</span> within 24 hours.
                  </p>

                  <div className="mt-8 p-4 rounded-2xl bg-black/60 border border-white/10 text-left w-full max-w-md font-mono text-xs text-gray-300">
                    <div className="text-gray-500 uppercase text-[10px] pb-1 border-b border-white/10">
                      Summary Ticket:
                    </div>
                    <div className="mt-2 flex justify-between">
                      <span className="text-gray-400">Company:</span>
                      <span className="text-white">{formData.company || 'Private Client'}</span>
                    </div>
                    <div className="mt-1 flex justify-between">
                      <span className="text-gray-400">Budget Range:</span>
                      <span className="text-cyan-300">{formData.budget}</span>
                    </div>
                    <div className="mt-1 flex justify-between">
                      <span className="text-gray-400">Estimated Timeline:</span>
                      <span className="text-cyan-300">{formData.timeline}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleReset}
                    className="mt-8 px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Form Error Toast if any */}
                  {errorMsg && (
                    <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-rose-400"></span>
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Project Type Chips */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2.5">
                      1. What service do you need?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {projectTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFormData({ ...formData, projectType: type })}
                          className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                            formData.projectType === type
                              ? 'bg-gradient-to-r from-cyan-500 to-teal-600 text-white shadow-md shadow-cyan-500/30'
                              : 'bg-black/50 border border-white/10 text-gray-400 hover:border-white/20 hover:text-white'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="e.g. Alex Morgan"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-white/10 focus:border-cyan-400 focus:outline-none text-white text-sm placeholder-gray-600 transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="alex@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-white/10 focus:border-cyan-400 focus:outline-none text-white text-sm placeholder-gray-600 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div>
                    <label htmlFor="contact-company" className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1.5">
                      Company / Organization
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      placeholder="e.g. Acme Innovations or URL"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-white/10 focus:border-cyan-400 focus:outline-none text-white text-sm placeholder-gray-600 transition-colors"
                    />
                  </div>

                  {/* Budget Selector */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2.5">
                      2. Estimated Project Budget
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {budgetTiers.map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setFormData({ ...formData, budget: tier })}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                            formData.budget === tier
                              ? 'bg-cyan-400/20 text-cyan-300 border border-cyan-400/50 shadow-sm shadow-cyan-400/30'
                              : 'bg-black/50 border border-white/10 text-gray-400 hover:text-white'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Timeline Selector */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2.5">
                      3. Target Timeline
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {timelineOptions.map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setFormData({ ...formData, timeline: time })}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                            formData.timeline === time
                              ? 'bg-cyan-400/20 text-cyan-300 border border-cyan-400/50'
                              : 'bg-black/50 border border-white/10 text-gray-400 hover:text-white'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1.5">
                      Project Details & Vision *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Tell us about what you want to achieve, existing pain points, or link to relevant inspiration..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-white/10 focus:border-cyan-400 focus:outline-none text-white text-sm placeholder-gray-600 transition-colors resize-none"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    id="submit-contact-form-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full bg-gradient-to-r from-cyan-500 to-teal-600 text-white font-bold text-xs uppercase tracking-widest shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] hover:from-cyan-400 hover:to-teal-500 transition-all duration-300 active:scale-98 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2 font-mono">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        Transmitting Inquiry...
                      </span>
                    ) : (
                      <>
                        <span>Send Project Inquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
