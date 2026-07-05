/**
 * Types and interfaces for the Nexora Studio portfolio app
 */

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  tags: string[];
  link: string;
  description: string;
  details?: string;
  stats?: {
    label: string;
    value: string;
  }[];
}

export interface Service {
  id: string;
  number: string;
  name: string;
  description: string;
  features: string[];
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  delivery: string;
  isPopular?: boolean;
}

export interface Testimonial {
  id: string;
  stars: number;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  service: string;
  budget: string;
  message: string;
  date: string;
  status: 'Pending' | 'Contacted' | 'Completed';
}
