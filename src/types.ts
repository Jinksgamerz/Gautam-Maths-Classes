import { LucideIcon } from 'lucide-react';

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Course {
  title: string;
  description: string;
  features: string[];
}

export interface Testimonial {
  name: string;
  rating: number;
  text: string;
}
