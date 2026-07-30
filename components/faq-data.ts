export type FaqCategory = 'All' | 'Checkup' | 'Websites' | 'Branding' | 'Marketing' | 'Automation' | 'Pricing' | 'Support' | 'General';

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: FaqCategory;
  relatedIds?: string[];
}

export const faqs: FAQ[] = [
  // --- Checkup ---
  {
    id: 'c1',
    category: 'Checkup',
    question: 'What is the Smart Business Checkup?',
    answer: 'The Smart Business Checkup is a guided business assessment that evaluates your business across branding, website, marketing, sales, customer management, automation, operations, and digital presence. At the end, you\'ll receive a personalized Business Action Report with practical recommendations to help your business grow.',
    relatedIds: ['c2', 'c3', 'c4']
  },
  {
    id: 'c2',
    category: 'Checkup',
    question: 'Is the Business Checkup free?',
    answer: 'Yes. The assessment is completely free. Once completed, you\'ll receive a professional report outlining your business strengths, weaknesses, and recommended next steps.',
    relatedIds: ['c1', 'c4']
  },
  {
    id: 'c3',
    category: 'Checkup',
    question: 'How long does it take?',
    answer: 'Most businesses complete the assessment in around 10–15 minutes. Progress is automatically saved, allowing you to continue later if needed.',
    relatedIds: ['c1', 'c13']
  },
  {
    id: 'c4',
    category: 'Checkup',
    question: 'Will I receive a report?',
    answer: 'Yes. After submitting the assessment, you\'ll receive a professionally designed PDF report branded with both your business details and the Mere Simplicity logo. The report includes your Business Readiness Score, Current Growth Stage, Missing Essentials, Improvement Opportunities, Priority Recommendations, and a Next Action Plan.',
    relatedIds: ['c5', 'c6']
  },
  {
    id: 'c5',
    category: 'Checkup',
    question: 'How is my Business Readiness Score calculated?',
    answer: 'Your score is based on multiple areas, including website quality, branding, marketing, customer acquisition, sales systems, business automation, online presence, operational efficiency, and growth readiness. The higher your score, the more prepared your business is for sustainable growth.',
    relatedIds: ['c4']
  },
  {
    id: 'c6',
    category: 'Checkup',
    question: 'What happens after I receive my report?',
    answer: 'You can choose to implement the recommendations yourself or work with Mere Simplicity to build a customized growth plan tailored to your business.',
    relatedIds: ['c4', 'c7']
  },
  {
    id: 'c7',
    category: 'Checkup',
    question: 'Do I have to become a client?',
    answer: 'No. The report is yours regardless of whether you decide to work with us. Our goal is to provide valuable insights that help your business move forward.',
    relatedIds: ['c6']
  },
  {
    id: 'c8',
    category: 'Checkup',
    question: 'Is my business information secure?',
    answer: 'Yes. Your information is stored securely and is only used to generate your report and provide relevant recommendations. We never sell or share your data with third parties.',
    relatedIds: []
  },
  {
    id: 'c9',
    category: 'Checkup',
    question: 'Can I update my assessment later?',
    answer: 'Yes. As your business grows, you can complete the assessment again to receive an updated evaluation and track your progress over time.',
    relatedIds: ['c1']
  },
  {
    id: 'c10',
    category: 'Checkup',
    question: 'Does this work for startups?',
    answer: 'Absolutely. Whether you\'re just starting, running a small business, or managing an established company, the assessment adapts its recommendations to your current stage.',
    relatedIds: ['c11']
  },
  {
    id: 'c11',
    category: 'Checkup',
    question: 'Which industries can use the checkup?',
    answer: 'The assessment supports businesses across many industries, including Retail, Construction, Manufacturing, Healthcare, Professional Services, Automotive, Hospitality, Education, Technology, Real Estate, E-commerce, and Non-profits.',
    relatedIds: ['c10']
  },
  {
    id: 'c12',
    category: 'Checkup',
    question: 'What if I don\'t know the answer to a question?',
    answer: 'No problem. Most questions use simple dropdowns and multiple-choice options. If you\'re unsure, choose the closest answer—the recommendations will still be useful.',
    relatedIds: ['c3']
  },
  {
    id: 'c13',
    category: 'Checkup',
    question: 'Can I save my progress?',
    answer: 'Yes. Your answers are automatically saved as you complete the assessment, allowing you to leave and return without starting over.',
    relatedIds: ['c3']
  },
  {
    id: 'c14',
    category: 'Checkup',
    question: 'How personalized are the recommendations?',
    answer: 'Every recommendation is generated based on your unique answers. Two businesses completing the assessment are unlikely to receive identical reports because the recommendations consider your industry, goals, challenges, current systems, budget, and business maturity.',
    relatedIds: ['c15']
  },
  {
    id: 'c15',
    category: 'Checkup',
    question: 'Do you use AI to generate recommendations?',
    answer: 'Yes. We use AI alongside proven business strategy frameworks to analyze your responses and generate practical, personalized recommendations. Every report is designed to provide actionable insights rather than generic advice.',
    relatedIds: ['c14']
  },
  {
    id: 'c16',
    category: 'Checkup',
    question: 'What makes this different from a normal business questionnaire?',
    answer: 'Most questionnaires simply collect information. The Smart Business Checkup analyzes your responses, identifies hidden gaps, benchmarks your business readiness, prioritizes improvements, and produces a structured action plan that helps you understand exactly what to do next.',
    relatedIds: ['c1']
  },

  // --- Websites ---
  {
    id: 'w1',
    category: 'Websites',
    question: 'How long does it take to build a website?',
    answer: 'Most website projects take between 2 to 6 weeks, depending on the complexity, number of pages, and how quickly we receive your content and feedback.',
    relatedIds: ['w2', 'w4']
  },
  {
    id: 'w2',
    category: 'Websites',
    question: 'Do I own my website after it\'s completed?',
    answer: 'Yes, 100%. Once the project is fully paid for and launched, you own the website, its design, and all its content.',
    relatedIds: ['w1', 'w7']
  },
  {
    id: 'w3',
    category: 'Websites',
    question: 'Can you redesign my existing website?',
    answer: 'Absolutely. We often help businesses modernize their existing websites, improving user experience, load speeds, and conversion rates.',
    relatedIds: ['w1', 'w4']
  },
  {
    id: 'w4',
    category: 'Websites',
    question: 'Will my website work on mobile devices?',
    answer: 'Yes. Every website we build is fully responsive, ensuring it looks and functions perfectly on smartphones, tablets, and desktops.',
    relatedIds: ['w6']
  },
  {
    id: 'w5',
    category: 'Websites',
    question: 'Can I edit my website myself?',
    answer: 'Yes, we build our websites with easy-to-use Content Management Systems (CMS) so you can update text, images, and blog posts without needing to code.',
    relatedIds: ['w2', 'w9']
  },
  {
    id: 'w6',
    category: 'Websites',
    question: 'Will my website be optimized for Google?',
    answer: 'Yes. We implement foundational on-page SEO best practices (like meta tags, fast loading speeds, and semantic structure) so Google can easily crawl and index your site.',
    relatedIds: ['m4']
  },
  {
    id: 'w7',
    category: 'Websites',
    question: 'Do you provide hosting and domain registration?',
    answer: 'We can manage the technical setup for you, including domain registration and premium, lightning-fast hosting, or we can deploy to your existing preferred hosting provider.',
    relatedIds: ['w9']
  },
  {
    id: 'w9',
    category: 'Websites',
    question: 'Do you provide website maintenance?',
    answer: 'Yes, we offer monthly maintenance plans to keep your website secure, updated, backed up, and running smoothly long after launch.',
    relatedIds: ['s3', 's1']
  },

  // --- Branding ---
  {
    id: 'b1',
    category: 'Branding',
    question: 'Can you design my logo?',
    answer: 'Yes. We design memorable, modern logos that reflect your business\'s core identity and appeal to your target audience.',
    relatedIds: ['b2', 'b3']
  },
  {
    id: 'b2',
    category: 'Branding',
    question: 'Do you create complete brand identities?',
    answer: 'Yes. Beyond just a logo, we create comprehensive brand guidelines including typography, color palettes, tone of voice, and visual assets.',
    relatedIds: ['b1', 'b4']
  },
  {
    id: 'b3',
    category: 'Branding',
    question: 'Can you redesign my current branding?',
    answer: 'Definitely. We can refresh outdated branding to help you appeal to a new market or reflect the evolution of your business.',
    relatedIds: ['b1', 'b2']
  },
  {
    id: 'b4',
    category: 'Branding',
    question: 'Do you provide business cards and company profiles?',
    answer: 'Yes, we design professional, print-ready business cards, letterheads, and digital/print company profiles to keep your brand consistent everywhere.',
    relatedIds: ['b2']
  },

  // --- Marketing ---
  {
    id: 'm1',
    category: 'Marketing',
    question: 'Can you help me get more customers?',
    answer: 'Yes. Through a combination of targeted digital marketing, SEO, and conversion-optimized websites, we help attract and convert more qualified leads.',
    relatedIds: ['m3', 'm4']
  },
  {
    id: 'm3',
    category: 'Marketing',
    question: 'Do you offer Facebook and Google Ads?',
    answer: 'Yes, we set up, manage, and optimize paid advertising campaigns on Google and Meta (Facebook/Instagram) to drive immediate, targeted traffic to your business.',
    relatedIds: ['m1', 'm5']
  },
  {
    id: 'm4',
    category: 'Marketing',
    question: 'Can you improve my Google ranking (SEO)?',
    answer: 'Yes. We offer comprehensive SEO services, including technical optimization, keyword research, and content strategy to improve your organic visibility over time.',
    relatedIds: ['w6', 'm5']
  },
  {
    id: 'm5',
    category: 'Marketing',
    question: 'How long before I see results?',
    answer: 'Paid ads can generate traffic and leads almost instantly. Organic SEO and content marketing typically take 3 to 6 months to start showing significant momentum.',
    relatedIds: ['m3', 'm4']
  },

  // --- Automation ---
  {
    id: 'a1',
    category: 'Automation',
    question: 'Can you build custom business software?',
    answer: 'Yes, we develop bespoke web applications and internal tools tailored specifically to how your business operates.',
    relatedIds: ['a2', 'a6']
  },
  {
    id: 'a2',
    category: 'Automation',
    question: 'Do you build booking systems?',
    answer: 'Yes. We integrate seamless, automated booking and scheduling systems that sync with your calendar and send automated reminders to clients.',
    relatedIds: ['a3']
  },
  {
    id: 'a3',
    category: 'Automation',
    question: 'Can you automate repetitive business tasks?',
    answer: 'Absolutely. We use tools like Zapier and custom APIs to automate data entry, email follow-ups, invoicing, and lead routing, saving you hours of manual work.',
    relatedIds: ['a6']
  },
  {
    id: 'a4',
    category: 'Automation',
    question: 'Do you create AI chatbots?',
    answer: 'Yes, we can build and train custom AI chatbots for your website to handle 24/7 customer support, answer FAQs, and qualify leads.',
    relatedIds: ['a5']
  },
  {
    id: 'a6',
    category: 'Automation',
    question: 'Can you connect my existing software together?',
    answer: 'Yes. We specialize in API integrations, making sure your CRM, accounting software, email marketing, and website all talk to each other seamlessly.',
    relatedIds: ['a3']
  },

  // --- Pricing ---
  {
    id: 'p1',
    category: 'Pricing',
    question: 'How much does a website cost?',
    answer: 'Our pricing is project-based and depends on your specific needs (e.g., number of pages, custom features, e-commerce). After a brief discovery call or completing the Business Checkup, we provide a transparent, customized quote.',
    relatedIds: ['p2', 'p3']
  },
  {
    id: 'p2',
    category: 'Pricing',
    question: 'How do you price your services?',
    answer: 'We provide flat-rate, value-based pricing for most projects so you know the exact cost upfront. For ongoing services like maintenance or marketing, we offer clear monthly retainers.',
    relatedIds: ['p1']
  },
  {
    id: 'p4',
    category: 'Pricing',
    question: 'Do you offer payment plans?',
    answer: 'Yes. For larger projects, we typically split the payment into milestones (e.g., 50% deposit, 25% at design approval, 25% before launch) to help manage cash flow.',
    relatedIds: ['p5']
  },
  {
    id: 'p5',
    category: 'Pricing',
    question: 'Is there a deposit required?',
    answer: 'Yes, we require a deposit (usually 50%) to secure your spot in our schedule and officially commence work on your project.',
    relatedIds: ['p4']
  },

  // --- Support ---
  {
    id: 's1',
    category: 'Support',
    question: 'Do you provide support after launch?',
    answer: 'Yes! We don\'t just launch and leave. We provide post-launch support and training to ensure you are comfortable managing your new systems.',
    relatedIds: ['s3', 's4']
  },
  {
    id: 's2',
    category: 'Support',
    question: 'Can I request changes later?',
    answer: 'Of course. Your business will evolve, and your digital presence should too. We are always available for future updates, expansions, or redesigns.',
    relatedIds: ['s1']
  },
  {
    id: 's3',
    category: 'Support',
    question: 'Do you offer monthly maintenance plans?',
    answer: 'Yes. Our monthly care plans cover security updates, backups, bug fixes, and minor content updates so you have complete peace of mind.',
    relatedIds: ['w9', 's1']
  },

  // --- General ---
  {
    id: 'g1',
    category: 'General',
    question: 'What makes Mere Simplicity different?',
    answer: 'We focus on business outcomes, not just aesthetics. We don\'t just build beautiful websites; we build complete, automated digital ecosystems designed to streamline your operations and grow your revenue.',
    relatedIds: ['g2']
  },
  {
    id: 'g2',
    category: 'General',
    question: 'Why should I choose Mere Simplicity instead of another agency?',
    answer: 'We act as your strategic partner. By taking the time to deeply understand your business through our Smart Business Checkup, we ensure every solution we deliver actually solves a real problem you are facing.',
    relatedIds: ['g1', 'g7']
  },
  {
    id: 'g4',
    category: 'General',
    question: 'Do you work remotely?',
    answer: 'Yes, we work with clients worldwide. We use tools like Google Meet, Slack, and Notion to ensure communication is seamless, no matter where you are located.',
    relatedIds: ['g6']
  },
  {
    id: 'g7',
    category: 'General',
    question: 'What industries do you specialize in?',
    answer: 'While we have deep experience in professional services, e-commerce, and SaaS, our strategic approach allows us to successfully adapt and deliver results for almost any industry.',
    relatedIds: ['c11']
  },
  {
    id: 'g8',
    category: 'General',
    question: 'Can you help if I don\'t know exactly what I need?',
    answer: 'Yes, this is very common! That is exactly why we built the Smart Business Checkup. It will help us identify your gaps and recommend exactly what you need to move forward.',
    relatedIds: ['c1', 'c12']
  },
  {
    id: 'g10',
    category: 'General',
    question: 'Can I upgrade later as my business grows?',
    answer: 'Yes. All our solutions are built to be highly scalable. We can start with a foundational setup and integrate more advanced features and automation as your business demands it.',
    relatedIds: ['w10']
  },
];
