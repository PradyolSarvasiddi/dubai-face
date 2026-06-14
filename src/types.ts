export interface Property {
  id: string;
  index: string;
  name: string;
  location: string;
  tagline: string;
  description: string;
  image: string;
}

export interface Service {
  index: string;
  title: string;
  description: string;
  image: string;
}

export interface WhyChooseUsItem {
  id: string;
  index: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  index: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

export interface Metric {
  value: string;
  targetValue: number;
  suffix: string;
  label: string;
  description: string;
}
