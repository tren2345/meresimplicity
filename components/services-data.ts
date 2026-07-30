export type Service = {
  id: string
  label: string
  title: string
  description: string
  includes: string[]
  bestFor: string
  result: string
}

export const services: Service[] = [
  {
    id: 'website',
    label: 'Website Services',
    title: 'Website Services',
    description:
      'Clean, fast websites that help customers understand and contact your business.',
    includes: [
      'Website structure and page planning',
      'Responsive design and development',
      'One-page, multi-page and landing pages',
      'Contact forms and WhatsApp buttons',
      'Basic SEO structure',
      'Domain, hosting and business email guidance',
    ],
    bestFor:
      'Businesses that need a professional online home, better credibility, and a clear customer journey.',
    result:
      'Customers can quickly see what you offer, trust your business, and contact you easily.',
  },
  {
    id: 'systems',
    label: 'Business Systems',
    title: 'Business Systems',
    description:
      'Simple systems that keep enquiries, bookings, customers, and follow-ups organized.',
    includes: [
      'Enquiry capture and tracking',
      'Booking and appointment flow',
      'Customer records and notes',
      'Follow-up reminders',
      'Quote and invoice structure',
    ],
    bestFor: 'Teams losing track of leads across WhatsApp, email, and notebooks.',
    result: 'Nothing slips through, and every enquiry has a clear next step.',
  },
  {
    id: 'automation',
    label: 'Automation',
    title: 'Automation',
    description:
      'Automation for repeated admin, enquiries, notifications, confirmations, and internal updates.',
    includes: [
      'Automatic enquiry notifications',
      'Booking and order confirmations',
      'Follow-up sequences',
      'Internal team updates',
      'Document and record automation',
    ],
    bestFor: 'Businesses doing the same manual admin tasks every single day.',
    result: 'Hours returned each week and far fewer forgotten follow-ups.',
  },
  {
    id: 'marketing',
    label: 'Marketing & Brand Growth',
    title: 'Marketing & Brand Growth',
    description:
      'Clear digital visibility support so people can find, understand, and remember your business.',
    includes: [
      'Google Business Profile setup',
      'Social profile structure and bios',
      'Content direction and messaging',
      'Local visibility improvements',
      'Simple campaign planning',
    ],
    bestFor: 'Businesses that are good at what they do but hard to find online.',
    result: 'More of the right people discover and remember your business.',
  },
  {
    id: 'registration',
    label: 'Business Registration Support',
    title: 'Business Registration Support',
    description:
      'Guidance for new businesses that need structure, documentation, and readiness before growing online.',
    includes: [
      'Company registration guidance',
      'Document and compliance checklist',
      'Banking and tax readiness pointers',
      'Naming and brand availability checks',
      'Next-step roadmap after registration',
    ],
    bestFor: 'Founders starting out who want the paperwork done in the right order.',
    result: 'A properly structured business ready to trade and grow with confidence.',
  },
  {
    id: 'operations',
    label: 'Operations Improvement',
    title: 'Operations Improvement',
    description:
      'Process cleanup for businesses that need smoother admin, delivery, communication, and team flow.',
    includes: [
      'Current process mapping',
      'Bottleneck and duplication review',
      'Simplified internal workflows',
      'Team responsibility clarity',
      'Practical tooling recommendations',
    ],
    bestFor: 'Growing teams where everything still depends on one person.',
    result: 'Work moves predictably instead of relying on memory and reminders.',
  },
  {
    id: 'branding',
    label: 'Branding & Business Identity',
    title: 'Branding & Business Identity',
    description:
      'A cleaner visual identity so your business looks serious, consistent, and trustworthy.',
    includes: [
      'Logo direction and refinement',
      'Colour and typography system',
      'Profile and cover assets',
      'Document and quote templates',
      'Simple brand usage guide',
    ],
    bestFor: 'Businesses whose quality of work is better than how they look.',
    result: 'A consistent, professional presence across every touchpoint.',
  },
  {
    id: 'sales',
    label: 'Sales Systems',
    title: 'Sales Systems',
    description:
      'Better customer flow from first enquiry to quote, follow-up, booking, and sale.',
    includes: [
      'Enquiry-to-quote flow',
      'Follow-up cadence and templates',
      'Pricing presentation structure',
      'Objection and FAQ handling',
      'Simple pipeline tracking',
    ],
    bestFor: 'Businesses getting enquiries but losing them before the sale.',
    result: 'A repeatable path that turns interest into paying customers.',
  },
  {
    id: 'store',
    label: 'Online Store / Ecommerce',
    title: 'Online Store / Ecommerce',
    description:
      'Online selling structure for businesses that want to show products and receive orders clearly.',
    includes: [
      'Product catalogue structure',
      'Cart and checkout guidance',
      'Payment and delivery setup direction',
      'Order notification flow',
      'Product photography guidance',
    ],
    bestFor: 'Product businesses selling through DMs and screenshots.',
    result: 'Customers can browse, order, and pay without a single back-and-forth.',
  },
  {
    id: 'full-setup',
    label: 'Full Business Digital Setup',
    title: 'Full Business Digital Setup',
    description:
      'A complete digital foundation connecting your website, brand, systems, automation, and customer flow.',
    includes: [
      'Website and brand foundation',
      'Systems and automation setup',
      'Marketing and visibility basics',
      'Customer journey mapping',
      'Handover and guidance',
    ],
    bestFor: 'Businesses that want everything set up properly, once.',
    result: 'One connected digital foundation instead of scattered tools.',
  },
]
