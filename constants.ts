
import { Project, Experience, Testimonial, SocialPost, MotionVideo } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'emrik',
    title: 'Men\'s Barber Emrik',
    category: 'Branding & Packaging',
    thumbnail: 'https://picsum.photos/800/1000?random=1',
    challenge: 'Reimagine a classic grooming line for the modern masculine aesthetic, focusing on tactile luxury.',
    solution: 'Engineered a branding system utilizing deep textures and minimalist typography with motion reveals.',
    impact: 'Established a premium market position, driving brand interest among high-end grooming distributors.',
    metrics: ['Brand Identity', 'Tactile Packaging', 'Motion Reveal'],
    tags: ['Branding', 'Packaging', '3D Motion'],
    fullDescription: 'The Emrik project was a deep dive into masculine luxury. We focused on the intersection of vintage barber culture and modern minimalist packaging. Every touchpoint, from the weight of the bottles to the foil stamping on the boxes, was designed to evoke a sense of high-end ritual.',
    processImages: ['https://picsum.photos/1200/800?random=101', 'https://picsum.photos/1200/800?random=102']
  },
  {
    id: 'lets-try',
    title: 'Let\'s Try',
    category: 'Full-Scale Packaging System',
    thumbnail: 'https://picsum.photos/800/800?random=2',
    challenge: 'Scale a snack packaging system across 80+ SKUs while maintaining brand consistency and speed to market.',
    solution: 'Developed a systematic design language and workflow that reduced turnaround by 20% (approx. 3 days/project).',
    impact: 'Orchestrated the Puff Range campaign resulting in ~30% engagement growth and 150K+ impressions.',
    metrics: ['80+ SKUs Managed', '20% Faster Turnaround', '30% Growth'],
    tags: ['Packaging Design', 'Systems Strategy', 'Marketing Campaigns'],
    fullDescription: 'Managing 80+ SKUs required more than just design; it required a design system. I built a modular template library that allowed the team to swap assets while maintaining brand integrity across diverse product lines.',
    processImages: ['https://picsum.photos/1200/800?random=201', 'https://picsum.photos/1200/800?random=202']
  },
  {
    id: 'lilliyan',
    title: 'Lilliyan',
    category: 'Fashion Identity',
    thumbnail: 'https://picsum.photos/800/1200?random=3',
    challenge: 'Create a sophisticated visual language for a fashion label that balances traditional craft with modern trends.',
    solution: 'Designed an elegant, serif-forward identity paired with vibrant, organized photography layouts.',
    impact: 'Lifted brand perception and secured successful launch partnerships.',
    metrics: ['Elegant Typography', 'Visual Storytelling', 'Brand Cohesion'],
    tags: ['Identity', 'Editorial', 'Art Direction'],
    fullDescription: 'Lilliyan stands at the crossroads of heritage and tomorrow. The visual identity uses custom ligatures to represent the "weaving" of tradition into contemporary fashion.'
  }
];

export const PACKAGING_GALLERY = [
  { id: 1, image: 'https://picsum.photos/800/1000?random=201', title: 'Artisanal Spirits', size: 'large' },
  { id: 2, image: 'https://picsum.photos/800/1000?random=202', title: 'Luxury Grooming', size: 'small' },
  { id: 3, image: 'https://picsum.photos/800/1000?random=203', title: 'Eco-Friendly Tech', size: 'medium' },
  { id: 4, image: 'https://picsum.photos/800/1000?random=204', title: 'Organic Snacks', size: 'small' },
  { id: 5, image: 'https://picsum.photos/800/1000?random=205', title: 'Fashion Footwear', size: 'large' },
  { id: 6, image: 'https://picsum.photos/800/1000?random=206', title: 'Skincare Rituals', size: 'medium' },
  { id: 7, image: 'https://picsum.photos/800/1000?random=207', title: 'Bespoke Jewelry', size: 'small' },
  { id: 8, image: 'https://picsum.photos/800/1000?random=208', title: 'Smart Accessories', size: 'medium' },
];

export const SOCIAL_POSTS: SocialPost[] = Array.from({ length: 18 }, (_, i) => ({
  id: i + 1,
  image: `https://picsum.photos/600/600?random=${i + 50}`
}));

export const MOTION_VIDEOS: MotionVideo[] = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  thumbnail: `https://picsum.photos/800/1400?random=${i + 80}`,
  title: `Motion Reel 0${i + 1}`
}));

export const SOCIAL_LINKS = {
  linkedIn: "https://linkedin.com/in/muntasirkamalravi",
  tiktok: "https://tiktok.com/@muntasirkamalravi",
  youtube: "https://youtube.com/@muntasirkamalravi?si=w0KQ0ShXTD75gviA",
  x: "https://x.com/muntasirravi",
  gmail: "mailto:ravi.muntasir@gmail.com"
};

export const EXPERIENCE: Experience[] = [
  {
    role: 'Lead Graphic & Motion Designer',
    company: 'Let\'s Try',
    period: '2022 – Present',
    description: [
      'Directed a 5-member design team; delivered 360+ packaging designs across categories.',
      'Engineered a packaging system covering 80+ SKUs, reducing turnaround by ~3 days per project (~20% faster).',
      'Orchestrated Puff Range campaign, resulting in ~30% engagement growth and ~150K+ impressions.'
    ],
    metrics: ['5-member Team Lead', '360+ Designs', '30% Engagement Growth']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    text: "Muntasir's ability to combine artistic motion with strategic branding is unparalleled. He reduced our design revision cycles by 20% while increasing output.",
    author: "Office of Communications",
    role: "UL Lafayette"
  }
];

export const SKILLS = [
  "Creative Leadership", "Brand Systems", "Design Strategy", "Mentorship", 
  "Process Optimization", "Strategic Thinking", "Adobe Suite", "After Effects", 
  "3D Packaging (Blender)", "UI Layouts (Figma)", "Motion Graphics"
];
