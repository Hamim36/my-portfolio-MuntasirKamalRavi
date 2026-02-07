
export interface Project {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  challenge: string;
  solution: string;
  impact: string;
  metrics: string[];
  tags: string[];
  fullDescription?: string;
  processImages?: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
  metrics?: string[];
}

export interface Testimonial {
  text: string;
  author: string;
  role: string;
}

export interface SocialPost {
  id: number;
  image: string;
}

export interface MotionVideo {
  id: number;
  thumbnail: string;
  title: string;
}
