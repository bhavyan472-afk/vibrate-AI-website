export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  icon: string;
  description: string;
  deliverables: string[];
  features: string[];
  popular?: boolean;
  highlightMetric: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  client: string;
  category: 'Websites' | 'UI/UX Design' | 'Web Apps' | 'E-Commerce' | 'Brand & Strategy';
  year: string;
  description: string;
  challenge: string;
  solution: string;
  results: {
    label: string;
    value: string;
  }[];
  deliverables: string[];
  techStack: string[];
  previewGradient: string;
  featured: boolean;
  accentColor: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  phase: string;
  description: string;
  timeline: string;
  activities: string[];
  outputs: string[];
  icon: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
  avatar: string;
  verifiedProject: string;
  result: string;
}

export interface StatItem {
  value: string;
  numericVal: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
}
