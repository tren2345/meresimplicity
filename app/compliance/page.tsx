import type { Metadata } from 'next'
import { LegalLayout } from '@/components/legal-layout'
import { 
  ShieldCheck, 
  FileText, 
  Scale, 
  Briefcase, 
  Layers, 
  CreditCard, 
  Mail, 
  Brain, 
  Copyright, 
  HelpCircle,
  ArrowUp,
  Globe
} from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Compliance Notice | Mere Simplicity',
  description: 'Compliance Notice and legal disclaimers for Mere Simplicity.',
}

const sections = [
  { id: 'privacy-policy', title: '1. Privacy Policy', icon: ShieldCheck },
  { id: 'terms-of-service', title: '2. Terms of Service', icon: FileText },
  { id: 'compliance-notice', title: '3. Compliance Notice', icon: Scale },
  { id: 'business-support', title: '4. Business Support Disclaimer', icon: Briefcase },
  { id: 'third-party', title: '5. Third-Party Platforms Notice', icon: Layers },
  { id: 'payment-integration', title: '6. Payment & Integration Notice', icon: CreditCard },
  { id: 'newsletter', title: '7. Newsletter & Communication', icon: Mail },
  { id: 'ai-evaluation', title: '8. AI Business Evaluation Disclaimer', icon: Brain },
  { id: 'intellectual-property', title: '9. Intellectual Property', icon: Copyright },
  { id: 'contact', title: '10. Contact', icon: HelpCircle },
]

export default function ComplianceNotice() {
  return (
    <LegalLayout>
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        
        <div className="mb-16">
          <p className="text-eyebrow mb-4">Mere Simplicity</p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-4">
            Compliance Notice
          </h1>
          <p className="text-sm font-bold text-muted-foreground">
            Last updated: July 2026
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 relative">
          
          {/* Sticky Table of Contents (Desktop) */}
          <aside className="hidden lg:block w-64 shrink-0 print:hidden">
            <nav className="sticky top-32">
              <h2 className="font-mono text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-6">
                Contents
              </h2>
              <ul className="space-y-4">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a 
                      href={`#${section.id}`}
                      className="group flex items-center gap-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <section.icon className="size-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                      <span className="leading-snug">{section.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Main Content */}
          <article className="flex-1 min-w-0 prose prose-base sm:prose-lg prose-neutral dark:prose-invert max-w-3xl pb-24">
            
            <section id="privacy-policy" className="scroll-mt-32 mb-16">
              <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                <div className="p-2 bg-secondary rounded-lg"><ShieldCheck className="size-5 text-foreground" /></div>
                <h2 className="text-2xl font-bold m-0">1. Privacy Policy</h2>
              </div>
              <p>
                Mere Simplicity may collect information submitted through forms, bookings, WhatsApp, email, or project communication so we can understand enquiries, provide business support, and follow up on requested services.
              </p>
              <p>
                We do not sell personal information.
              </p>
              <p>
                Read the full Privacy Policy for complete details about how information is collected, used, stored, protected, and managed.
              </p>
              <div className="mt-8 not-prose">
                <Link href="/privacy" className="inline-flex items-center justify-center rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5">
                  View Privacy Policy &rarr;
                </Link>
              </div>
            </section>

            <section id="terms-of-service" className="scroll-mt-32 mb-16">
              <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                <div className="p-2 bg-secondary rounded-lg"><FileText className="size-5 text-foreground" /></div>
                <h2 className="text-2xl font-bold m-0">2. Terms of Service</h2>
              </div>
              <p>
                Services, timelines, deliverables, payment terms, and responsibilities depend on the agreed project scope.
              </p>
              <p>
                A project begins only after the scope and payment approach have been agreed in writing.
              </p>
              <div className="mt-8 not-prose">
                <Link href="/terms" className="inline-flex items-center justify-center rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5">
                  View Terms of Service &rarr;
                </Link>
              </div>
            </section>

            <section id="compliance-notice" className="scroll-mt-32 mb-16">
              <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                <div className="p-2 bg-secondary rounded-lg"><Scale className="size-5 text-foreground" /></div>
                <h2 className="text-2xl font-bold m-0">3. Compliance Notice</h2>
              </div>
              <p>
                Mere Simplicity may request business documents, identification, company details, proof of ownership, or other supporting information where required to assist with business setup, registrations, payment integrations, compliance preparation, or verification.
              </p>
              <p>
                Mere Simplicity is <strong>not</strong> a government authority and is <strong>not officially affiliated</strong> with:
              </p>
              <ul>
                <li>CIPC</li>
                <li>SARS</li>
                <li>CSD</li>
                <li>COIDA</li>
                <li>UIF</li>
                <li>Department of Labour</li>
                <li>or any government institution</li>
              </ul>
              <p>unless explicitly stated.</p>
              <p>
                We provide digital support, preparation assistance, business guidance, and practical implementation support.
              </p>
              <p>
                Official registrations and legal compliance remain subject to the relevant government authority.
              </p>
            </section>

            <section id="business-support" className="scroll-mt-32 mb-16">
              <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                <div className="p-2 bg-secondary rounded-lg"><Briefcase className="size-5 text-foreground" /></div>
                <h2 className="text-2xl font-bold m-0">4. Business Support Disclaimer</h2>
              </div>
              <p>Mere Simplicity provides:</p>
              <ul className="grid sm:grid-cols-2 gap-x-4">
                <li>Website Development</li>
                <li>Branding</li>
                <li>Marketing</li>
                <li>CRM Setup</li>
                <li>Automation</li>
                <li>Business Systems</li>
                <li>Digital Support</li>
                <li>Documentation Guidance</li>
                <li>Business Checkups</li>
                <li>Strategy</li>
              </ul>
              <p>
                This information should never be interpreted as legal, tax, accounting, investment, or financial advice.
              </p>
              <p>
                Clients remain responsible for confirming official requirements with the appropriate authority or licensed professional.
              </p>
            </section>

            <section id="third-party" className="scroll-mt-32 mb-16">
              <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                <div className="p-2 bg-secondary rounded-lg"><Layers className="size-5 text-foreground" /></div>
                <h2 className="text-2xl font-bold m-0">5. Third-Party Platforms Notice</h2>
              </div>
              <p>Mere Simplicity may help clients prepare, understand, or integrate services involving:</p>
              <ul className="columns-2 sm:columns-3 gap-4">
                <li>CIPC</li>
                <li>SARS</li>
                <li>CSD</li>
                <li>COIDA</li>
                <li>Google Business Profile</li>
                <li>Google Workspace</li>
                <li>Meta</li>
                <li>WhatsApp Business</li>
                <li>Microsoft 365</li>
                <li>Stripe</li>
                <li>PayFast</li>
                <li>Paystack</li>
                <li>Ozow</li>
                <li>Yoco</li>
                <li>WooCommerce</li>
                <li>Shopify</li>
                <li>WordPress</li>
                <li>Cloudflare</li>
                <li>Vercel</li>
                <li>Firebase</li>
                <li>Resend</li>
                <li>Domains</li>
                <li>Hosting Providers</li>
                <li>Other Digital Platforms</li>
              </ul>
              <p>
                Mere Simplicity is not endorsed by, affiliated with, or acting on behalf of these organisations unless specifically stated.
              </p>
              <p>
                Their own policies, pricing, approvals, privacy policies, service availability, and terms always apply.
              </p>
            </section>

            <section id="payment-integration" className="scroll-mt-32 mb-16">
              <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                <div className="p-2 bg-secondary rounded-lg"><CreditCard className="size-5 text-foreground" /></div>
                <h2 className="text-2xl font-bold m-0">6. Payment & Integration Notice</h2>
              </div>
              <p>We may assist with planning or integrating:</p>
              <ul className="columns-2 sm:columns-3 gap-4">
                <li>EFT</li>
                <li>Payment Links</li>
                <li>Online Checkout</li>
                <li>Visa</li>
                <li>Mastercard</li>
                <li>PayFast</li>
                <li>Paystack</li>
                <li>Ozow</li>
                <li>Yoco</li>
                <li>Stripe</li>
                <li>Peach Payments</li>
                <li>Other Payment Providers</li>
              </ul>
              <p>
                Availability depends entirely on the provider.
              </p>
              <p>
                Approval, verification, KYC requirements, fees, processing times, and account decisions are controlled solely by those providers.
              </p>
              <p>Mere Simplicity cannot guarantee approval.</p>
            </section>

            <section id="newsletter" className="scroll-mt-32 mb-16">
              <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                <div className="p-2 bg-secondary rounded-lg"><Mail className="size-5 text-foreground" /></div>
                <h2 className="text-2xl font-bold m-0">7. Newsletter & Communication Notice</h2>
              </div>
              <p>
                If users subscribe, submit forms, request quotations, complete the Smart Business Checkup, or contact Mere Simplicity, we may communicate using:
              </p>
              <ul>
                <li>Email</li>
                <li>Phone</li>
                <li>WhatsApp</li>
                <li>SMS</li>
                <li>Social Media</li>
              </ul>
              <p>Communication is used for:</p>
              <ul>
                <li>Business support</li>
                <li>Project updates</li>
                <li>Quotations</li>
                <li>Follow-ups</li>
                <li>Service notifications</li>
                <li>Educational resources</li>
                <li>Business insights</li>
              </ul>
              <p>
                Users may unsubscribe or request communication to stop at any time.
              </p>
              <p>We never sell personal information.</p>
            </section>

            <section id="ai-evaluation" className="scroll-mt-32 mb-16">
              <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                <div className="p-2 bg-secondary rounded-lg"><Brain className="size-5 text-foreground" /></div>
                <h2 className="text-2xl font-bold m-0">8. AI Business Evaluation Disclaimer</h2>
              </div>
              <p>
                The Smart Business Checkup uses AI to generate personalised recommendations based on the information submitted.
              </p>
              <p>
                Recommendations are intended for business improvement and strategic guidance only.
              </p>
              <p>
                AI outputs are not legal, accounting, financial, investment, or regulatory advice and should not replace professional consultation.
              </p>
              <p>Users remain responsible for making final business decisions.</p>
            </section>

            <section id="intellectual-property" className="scroll-mt-32 mb-16">
              <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                <div className="p-2 bg-secondary rounded-lg"><Copyright className="size-5 text-foreground" /></div>
                <h2 className="text-2xl font-bold m-0">9. Intellectual Property</h2>
              </div>
              <p>
                All website content, branding, reports, graphics, AI-generated evaluations, layouts, source code, documentation, and downloadable resources remain the intellectual property of Mere Simplicity unless otherwise agreed in writing.
              </p>
              <p>No material may be copied or redistributed without permission.</p>
            </section>

            <section id="contact" className="scroll-mt-32 mb-16">
              <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                <div className="p-2 bg-secondary rounded-lg"><HelpCircle className="size-5 text-foreground" /></div>
                <h2 className="text-2xl font-bold m-0">10. Contact</h2>
              </div>
              <p>
                For compliance, legal enquiries, privacy requests, or support contact:
              </p>
              <div className="mt-8 not-prose flex flex-col gap-4 p-6 bg-secondary/50 rounded-2xl border border-border">
                <div className="flex items-center gap-3">
                  <Mail className="size-5 text-muted-foreground" />
                  <a href="mailto:info@meresimplicity.com" className="font-medium hover:underline">info@meresimplicity.com</a>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="size-5 text-muted-foreground" />
                  <a href="https://meresimplicity.com" className="font-medium hover:underline">meresimplicity.com</a>
                </div>
              </div>
            </section>

            {/* Back to Top */}
            <div className="mt-24 pt-8 border-t border-border flex justify-end print:hidden">
              <a href="#" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Back to Top
                <ArrowUp className="size-4" />
              </a>
            </div>

          </article>
        </div>
      </div>
    </LegalLayout>
  )
}
