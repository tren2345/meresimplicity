export interface ServiceData {
  slug: string;
  title: string;
  description: string;
  overview: string;
  benefits: string[];
  process: string[];
  faqs: { question: string; answer: string }[];
}

export const servicesData: ServiceData[] = [
  {
    slug: 'website-design',
    title: 'Website Design',
    description: 'Professional, high-converting websites built for growth.',
    overview: 'Your website is your 24/7 salesperson. We build modern, responsive, and blazing-fast websites tailored to convert visitors into clients.',
    benefits: ['Mobile-first design', 'SEO optimised', 'Fast loading speeds', 'Custom branding integration'],
    process: ['Discovery Session', 'Wireframing & Design', 'Development', 'Launch & Handover'],
    faqs: [
      { question: 'How long does it take?', answer: 'Most standard websites take between 2 to 4 weeks from start to finish.' },
      { question: 'Do I own the website?', answer: 'Yes, 100%. Once handed over, the website is completely yours.' }
    ]
  },
  {
    slug: 'business-registration',
    title: 'Business Registration Support',
    description: 'Hassle-free company setup and compliance guidance.',
    overview: 'Navigate the complex world of CIPC, SARS, and compliance with ease. We guide you through the preparation and submission processes.',
    benefits: ['Save time and avoid rejection', 'Clear, step-by-step guidance', 'Document preparation assistance', 'Compliance readiness'],
    process: ['Consultation', 'Document Gathering', 'Submission Support', 'Final Compliance Check'],
    faqs: [
      { question: 'Are you affiliated with CIPC?', answer: 'No, we are an independent consultancy offering digital and administrative support to prepare your submissions.' },
    ]
  },
  {
    slug: 'branding',
    title: 'Branding & Identity',
    description: 'Build a memorable, professional brand that stands out.',
    overview: 'A brand is more than a logo. We create cohesive visual identities that communicate trust and premium quality to your target market.',
    benefits: ['Professional logo design', 'Brand guidelines', 'Social media assets', 'Consistent visual identity'],
    process: ['Brand Discovery', 'Concept Creation', 'Refinement', 'Final Asset Delivery'],
    faqs: [
      { question: 'What do I receive?', answer: 'You receive all source files, logos in multiple formats (PNG, SVG, PDF), and a comprehensive brand guideline document.' }
    ]
  },
  {
    slug: 'marketing',
    title: 'Marketing',
    description: 'Data-driven marketing strategies to acquire new clients.',
    overview: 'Stop wasting money on ineffective ads. We design targeted marketing campaigns across Google and Social Media that drive measurable ROI.',
    benefits: ['Targeted ad campaigns', 'Performance tracking', 'Audience segmentation', 'Lead generation focus'],
    process: ['Market Research', 'Campaign Setup', 'A/B Testing', 'Scaling & Optimisation'],
    faqs: [
      { question: 'Which platforms do you use?', answer: 'We focus primarily on Google Ads, Meta (Facebook/Instagram), and LinkedIn depending on your audience.' }
    ]
  },
  {
    slug: 'automation',
    title: 'Business Automation',
    description: 'Save hours every week by automating repetitive tasks.',
    overview: 'If you are doing the same digital task more than three times a week, it should be automated. We connect your apps to work seamlessly together.',
    benefits: ['Reduce human error', 'Save countless hours', 'Instant lead follow-ups', 'Scalable operations'],
    process: ['Workflow Audit', 'Tool Selection', 'Zapier/Make Integration', 'Testing & Deployment'],
    faqs: [
      { question: 'What can be automated?', answer: 'Almost anything digital: email follow-ups, invoice generation, lead routing, CRM updates, and data entry.' }
    ]
  },
  {
    slug: 'crm',
    title: 'CRM Setup',
    description: 'Organise your leads and close more deals systematically.',
    overview: 'Stop using spreadsheets for sales. We implement powerful CRM systems tailored to your sales process so you never lose track of a prospect.',
    benefits: ['Centralised client data', 'Automated follow-ups', 'Sales pipeline visibility', 'Better customer service'],
    process: ['Needs Analysis', 'Platform Setup', 'Data Migration', 'Team Training'],
    faqs: [
      { question: 'Which CRM do you recommend?', answer: 'We typically recommend HubSpot or GoHighLevel, but we tailor our recommendation to your specific business needs.' }
    ]
  },
  {
    slug: 'business-systems',
    title: 'Business Systems',
    description: 'End-to-end digital architecture for modern operations.',
    overview: 'We design and integrate comprehensive digital ecosystems, ensuring your website, CRM, marketing, and operations talk to each other.',
    benefits: ['Streamlined operations', 'Data consistency', 'Reduced software bloat', 'Scalable architecture'],
    process: ['Systems Audit', 'Architecture Design', 'Implementation', 'Ongoing Support'],
    faqs: [
      { question: 'Do I need this if I am a startup?', answer: 'Yes. Building the right systems from day one prevents costly migrations and data chaos later.' }
    ]
  },
  {
    slug: 'ai',
    title: 'AI Integration',
    description: 'Leverage artificial intelligence to work smarter.',
    overview: 'Integrate custom AI chatbots, automated content generation, and intelligent workflows directly into your daily operations.',
    benefits: ['24/7 customer support via AI', 'Rapid content generation', 'Intelligent data analysis', 'Reduced operational costs'],
    process: ['AI Readiness Assessment', 'Custom Prompt Engineering', 'Platform Integration', 'Testing & Refinement'],
    faqs: [
      { question: 'Is my data secure?', answer: 'We implement AI solutions using enterprise-grade APIs that do not use your private data to train public models.' }
    ]
  },
  {
    slug: 'maintenance',
    title: 'Website Maintenance',
    description: 'Keep your digital presence secure, updated, and fast.',
    overview: 'Websites need ongoing care. We handle security patches, plugin updates, content changes, and uptime monitoring so you don\'t have to.',
    benefits: ['Enhanced security', 'Guaranteed uptime', 'Monthly performance reports', 'Priority support'],
    process: ['Onboarding', 'Initial Audit', 'Monthly Maintenance Cycle', 'Reporting'],
    faqs: [
      { question: 'Can I update content myself?', answer: 'Yes, but our maintenance plans include content updates if you prefer us to handle it.' }
    ]
  },
  {
    slug: 'seo',
    title: 'SEO',
    description: 'Rank higher on Google and drive organic traffic.',
    overview: 'We optimise your website\'s technical structure, content, and authority to ensure your business is found when customers search for your services.',
    benefits: ['Increased organic traffic', 'Higher keyword rankings', 'Better user experience', 'Long-term lead generation'],
    process: ['Technical Audit', 'Keyword Research', 'On-page Optimisation', 'Off-page Strategy'],
    faqs: [
      { question: 'How long until I see results?', answer: 'SEO is a long-term strategy. Significant results typically take 3 to 6 months depending on competition.' }
    ]
  },
  {
    slug: 'hosting',
    title: 'Hosting & Domains',
    description: 'Secure, blazing-fast hosting and domain management.',
    overview: 'We provide enterprise-grade cloud hosting and manage your domain names, DNS records, and SSL certificates for total peace of mind.',
    benefits: ['99.9% Uptime Guarantee', 'Free SSL Certificates', 'Daily Backups', 'Global CDN'],
    process: ['Domain Registration/Transfer', 'DNS Configuration', 'Server Provisioning', 'Launch'],
    faqs: [
      { question: 'Can you migrate my existing site?', answer: 'Yes, we provide seamless, zero-downtime migrations to our hosting infrastructure.' }
    ]
  },
  {
    slug: 'ecommerce',
    title: 'Ecommerce',
    description: 'Sell your products online with a professional store.',
    overview: 'We build custom online stores that make it easy for customers to browse, buy, and pay — whether you sell physical products, digital goods, or services.',
    benefits: ['Secure payment integration', 'Inventory management', 'Mobile-optimised storefront', 'Automated order notifications'],
    process: ['Store Strategy', 'Platform Setup', 'Product Upload', 'Launch & Training'],
    faqs: [
      { question: 'Which platform do you use?', answer: 'We typically build on Shopify or WooCommerce, depending on your needs and budget.' },
      { question: 'Can I manage it myself?', answer: 'Yes. We train you on adding products, managing orders, and running promotions.' }
    ]
  }
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return servicesData.find(s => s.slug === slug);
}
