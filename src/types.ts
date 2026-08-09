export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  note?: string;
  icon: string; // lucide icon name
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  aspectClass: string; // for masonry grid
}

export interface Testimonial {
  id: string;
  stars: number;
  author: string;
  text: string;
  tag: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Stat {
  value: string;
  label: string;
  detail: string;
}
