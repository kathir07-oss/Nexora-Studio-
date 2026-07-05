import { Project, Service, PricingPlan, Testimonial, FAQItem } from './types';

export const services: Service[] = [
  {
    id: 'service-1',
    number: '01',
    name: 'Website Design',
    description: 'Create elegant UI/UX designs that represent your brand professionally.',
    features: [
      'Custom UI Design',
      'Mobile Responsive',
      'User Experience',
      'Landing Pages',
      'Modern Layouts'
    ]
  },
  {
    id: 'service-2',
    number: '02',
    name: 'Website Development',
    description: 'Fast, secure, and SEO-friendly websites built using modern technologies.',
    features: [
      'Next.js Development',
      'Fast Performance',
      'SEO Ready',
      'Contact Forms',
      'Analytics Integration'
    ]
  }
];

export const projects: Project[] = [
  {
    id: 'project-1',
    title: 'GVR Fitness',
    category: 'Premium Athletic & Gym Club',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200',
    tags: ['React', 'Vite', 'Tailwind CSS'],
    link: 'https://gvrfitness.vercel.app/',
    description: 'A high-performance modern web platform for GVR Fitness, featuring immersive membership plans, class schedules, and interactive trainer profiles.',
    stats: [
      { label: 'Member Onboarding', value: '+64%' },
      { label: 'Page Performance', value: '98/100' }
    ]
  },
  {
    id: 'project-2',
    title: 'Xtream Body Health & Fitness',
    category: 'Elite Personal Training & Coaching',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=1200',
    tags: ['Next.js', 'Framer Motion', 'Tailwind CSS'],
    link: 'https://xtreme-body-health-fitness.vercel.app/',
    description: 'A premium bespoke fitness brand experience for Xtream Body, engineered to convert organic traffic into elite training clients through elegant visual storytelling.',
    stats: [
      { label: 'Lead Conversion', value: '+120%' },
      { label: 'Engagement Duration', value: '3.5 mins' }
    ]
  }
];

export const pricingPlans: PricingPlan[] = [
  {
    id: 'pricing-1',
    name: 'landing page',
    price: '₹2,999',
    description: 'A professional page with contact form and automatic emails. Quickly online.',
    features: [
      '1 page (landing page)',
      'Contact form',
      'Automatic emails',
      'Mobile optimized'
    ],
    delivery: '1 to 2 Weeks'
  },
  {
    id: 'pricing-2',
    name: 'standard',
    price: '₹5,999',
    description: 'The perfect start for professional demands. Ideal for established websites.',
    features: [
      '3 pages',
      'Contact form',
      'Automatic emails',
      'Mobile optimized'
    ],
    delivery: '2 to 3 Weeks',
    isPopular: true
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    stars: 5,
    quote: 'The website exceeded our expectations. Premium design, fast execution, and excellent communication throughout.',
    author: 'Rajenis Domor',
    role: 'Founder, Culinary House',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'testimonial-2',
    stars: 5,
    quote: 'Our business looks far more professional now. Our inquiries have doubled since we launched with Nexora Studio.',
    author: 'Priye a M',
    role: 'Director, Pulse Studio',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
  }
];

export const faqs: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Why Nexora Studio?',
    answer: "We are a dedicated team of experts. That's your biggest advantage: We are the most motivated partners you'll find. We work around the clock on your project and won't rest until you're 100% happy. Direct contact, no waiting, maximum dedication."
  },
  {
    id: 'faq-2',
    question: 'How long does it take?',
    answer: 'My motto: "Faster live, faster growth". Simple projects are often completed in 1-2 weeks. Complex platforms require more time depending on scope. (The Starter plan is delivered in 1 to 2 weeks, and the Business plan is delivered in 2 to 4 weeks).'
  },
  {
    id: 'faq-3',
    question: 'How much does a website cost?',
    answer: 'All prices are calculated individually on request. Every project is unique and priced based on your specific requirements and scope. Contact me for a free, no-obligation quote.'
  },
  {
    id: 'faq-4',
    question: 'What technologies does Nexora Studio use?',
    answer: 'We primarily develop with Next.js 16, React 19, TypeScript, and Tailwind CSS. Backend: Supabase, Stripe for payments. All websites are optimized for PageSpeed 100/100.'
  },
  {
    id: 'faq-5',
    question: 'Are Nexora Studio websites SEO-optimized?',
    answer: 'Yes, basic SEO is always included: Structured data (Schema.org), meta tags, sitemap, performance optimization, and mobile responsive design.'
  },
  {
    id: 'faq-6',
    question: 'Do you offer in-person consultations?',
    answer: 'Yes, personal meetings can be arranged if necessary. However, we primarily work digitally via video calls — flexible to your schedule.'
  },
  {
    id: 'faq-7',
    question: 'Why not use a page builder like Wix or Squarespace?',
    answer: 'Page builders are simple but limited. My custom development offers: Unlimited customization, better performance (PageSpeed 100 vs. 50-70), professional SEO, and unique design.'
  }
];
