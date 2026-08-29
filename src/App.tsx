import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ProcessSection } from './components/ProcessSection';
import { AboutSection } from './components/AboutSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { CTASection } from './components/CTASection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ProjectPlannerModal } from './components/ProjectPlannerModal';
import { PortfolioProject } from './types';

export default function App() {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<PortfolioProject | null>(null);
  const [isPlannerOpen, setIsPlannerOpen] = useState<boolean>(false);
  const [selectedServiceContext, setSelectedServiceContext] = useState<string>('');
  const [selectedProjectContext, setSelectedProjectContext] = useState<string>('');

  const handleOpenPlanner = (service?: string, projectContext?: string) => {
    setSelectedServiceContext(service || '');
    setSelectedProjectContext(projectContext || '');
    setIsPlannerOpen(true);
  };

  const handleViewWorkClick = () => {
    const workSection = document.getElementById('work');
    if (workSection) {
      workSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    handleOpenPlanner(serviceTitle);
  };

  const handleStartProjectWithStack = (projectName: string) => {
    handleOpenPlanner(undefined, projectName);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#e5e7eb] flex flex-col selection:bg-cyan-500/30 selection:text-cyan-200 relative overflow-hidden font-sans">
      {/* Theme Ambient Glow Background Lights */}
      <div className="fixed top-[-100px] right-[-100px] w-[500px] h-[500px] bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none -z-0"></div>
      <div className="fixed bottom-[-100px] left-[-100px] w-[500px] h-[500px] bg-teal-500/10 blur-[140px] rounded-full pointer-events-none -z-0"></div>
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 blur-[160px] rounded-full pointer-events-none -z-0"></div>

      {/* Top Navbar */}
      <Navbar onOpenProjectModal={() => handleOpenPlanner()} />

      {/* Main Page Sections */}
      <main className="flex-1 relative z-10">
        {/* 1. Hero Section */}
        <Hero
          onOpenProjectModal={() => handleOpenPlanner()}
          onViewWorkClick={handleViewWorkClick}
        />

        {/* 2. Services Section: What We Do */}
        <ServicesSection onSelectService={handleSelectService} />

        {/* 3. Featured Work / Portfolio: Selected Work */}
        <PortfolioSection onSelectProject={(p) => setSelectedCaseStudy(p)} />

        {/* 4. Why Choose Us */}
        <WhyChooseUs onOpenProjectModal={() => handleOpenPlanner()} />

        {/* 5. Process Section: How We Work */}
        <ProcessSection />

        {/* 6. About Section: Designing the Future of the Web */}
        <AboutSection onOpenProjectModal={() => handleOpenPlanner()} />

        {/* 7. Testimonials Section: What Our Clients Say */}
        <TestimonialsSection />

        {/* 8. CTA Section: Have a Project in Mind? */}
        <CTASection onOpenProjectModal={() => handleOpenPlanner()} />

        {/* 9. Interactive Contact / Estimator Form */}
        <ContactSection initialService={selectedServiceContext} />
      </main>

      {/* Footer */}
      <Footer
        onSelectService={handleSelectService}
        onOpenProjectModal={() => handleOpenPlanner()}
      />

      {/* Modals */}
      <CaseStudyModal
        project={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onStartProjectWithStack={handleStartProjectWithStack}
      />

      <ProjectPlannerModal
        isOpen={isPlannerOpen}
        onClose={() => setIsPlannerOpen(false)}
        initialService={selectedServiceContext}
        initialProjectContext={selectedProjectContext}
      />
    </div>
  );
}
