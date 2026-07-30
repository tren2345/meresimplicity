import { servicesData } from './services-data';

export interface SearchResult {
  title: string;
  url: string;
  type: 'Service' | 'Page' | 'Policy' | 'Resource';
  description?: string;
}

export const searchIndex: SearchResult[] = [
  // Pages
  { title: 'Home', url: '/', type: 'Page', description: 'Mere Simplicity homepage' },
  { title: 'Founder (BK Sithole)', url: '/founder', type: 'Page', description: 'Meet the founder of Mere Simplicity' },
  { title: 'Smart Business Checkup', url: '/#checkup', type: 'Page', description: 'Take our free business diagnostic checkup' },
  { title: 'Contact Us', url: '/#contact', type: 'Page', description: 'Get in touch with Mere Simplicity' },
  { title: 'FAQ', url: '/#faq', type: 'Page', description: 'Frequently asked questions' },
  
  // Policies
  { title: 'Privacy Policy', url: '/privacy', type: 'Policy', description: 'Read our privacy policy' },
  { title: 'Terms of Service', url: '/terms', type: 'Policy', description: 'Read our terms of service' },
  { title: 'Compliance Notice', url: '/compliance', type: 'Policy', description: 'Read our compliance and legal notice' },
  
  // Resources (Placeholders linking to coming-soon)
  { title: 'Blog', url: '/coming-soon', type: 'Resource', description: 'Read our latest articles' },
  { title: 'Business Guides', url: '/coming-soon', type: 'Resource', description: 'Free guides for your business' },
  { title: 'Client Portal', url: '/coming-soon', type: 'Resource', description: 'Login to your client dashboard' },
];

// Add all services to index
servicesData.forEach(service => {
  searchIndex.push({
    title: service.title,
    url: `/services/${service.slug}`,
    type: 'Service',
    description: service.description
  });
});
