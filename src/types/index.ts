export type ServiceCategory =
  | 'Website Development'
  | 'AI & Intelligent Systems'
  | 'Mobile & Web Applications'
  | 'Software & SaaS'
  | 'Digital Business Services'
  | 'Technology Support';

export interface Service {
  id: string;
  slug: string;
  title: string;
  category: ServiceCategory;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  features: string[];
  targetAudience: string;
  deliveryProcess: { step: number; title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  published: boolean;
  featured: boolean;
  order: number;
  iconName?: string;
  updatedAt?: string;
}

export type ProductStatus = 'In Development' | 'Beta' | 'Available' | 'Discontinued';

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  status: ProductStatus;
  version?: string;
  platforms: string[];
  features: string[];
  verifiedDownloadUrl?: string; // Only shown when verified URL exists
  launchDate?: string;
  published: boolean;
  featured: boolean;
  order: number;
  releaseNotes?: string[];
  iconType?: 'assistant' | 'downloader' | 'cloud' | 'tool';
  updatedAt?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  clientType: string;
  summary: string;
  description: string;
  technologies: string[];
  outcomes: string[];
  liveUrl?: string;
  category: string;
  published: boolean;
  featured: boolean;
  order: number;
  updatedAt?: string;
}

export type EnquiryStatus = 'new' | 'reviewed' | 'in_progress' | 'closed' | 'archived';

export interface Enquiry {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  service: string;
  budget?: string;
  description: string;
  preferredContact: 'email' | 'phone' | 'whatsapp';
  status: EnquiryStatus;
  internalNotes?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  published: boolean;
}

export interface SiteSettings {
  brandName: string;
  brandTagline: string;
  brandStatement: string;
  headline: string;
  supportingText: string;
  supportEmail: string;
  contactPhone: string;
  headquarters: string;
  socials: {
    github?: string;
    twitter?: string;
    linkedin?: string;
  };
  seoTitle: string;
  seoDescription: string;
  updatedAt: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  details: string;
  adminEmail: string;
  timestamp: string;
}
