import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  company: string;
  content: string;
  image?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}
