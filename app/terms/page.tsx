import Link from 'next/link'
import type { Metadata } from 'next'
import { LegalLayout } from '@/components/legal-layout'

export const metadata: Metadata = {
  title: 'Terms of Service | Mere Simplicity',
  description: 'Terms of Service for Mere Simplicity',
}

export default function TermsOfService() {
  return (
    <LegalLayout>
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        
        <p className="text-eyebrow mb-4">Mere Simplicity</p>
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-4">
          Terms of Service
        </h1>
        <p className="text-sm font-bold text-foreground mb-12">
          Last updated: July 4, 2026
        </p>

        <div className="prose prose-sm sm:prose-base prose-neutral dark:prose-invert max-w-none space-y-6">
          <p>
            These terms explain the basic conditions for using the Mere Simplicity website and working with Mere Simplicity for business support, digital setup, and related services.
          </p>

          <h2 className="text-xl font-bold mt-10 mb-4">1. Services</h2>
          <p>Mere Simplicity may provide support across the following areas:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Website design and development</li>
            <li>Business setup and documentation support</li>
            <li>Branding and marketing support</li>
            <li>Automation, admin systems, dashboards, and CRM setup</li>
            <li>Consultations, business checkups, and project guidance</li>
            <li>Platform navigation and compliance preparation support</li>
          </ul>

          <h2 className="text-xl font-bold mt-10 mb-4">2. Consultations and Project Scope</h2>
          <p>
            Consultations help clarify your needs and recommend suitable next steps. A project only begins once the scope, deliverables, timing, and payment approach have been agreed in writing.
          </p>

          <h2 className="text-xl font-bold mt-10 mb-4">3. Payments</h2>
          <p>
            Payment terms may differ by service. Projects may require a deposit, staged payments, invoice-based payment, or monthly support arrangement depending on the agreed scope.
          </p>

          <h2 className="text-xl font-bold mt-10 mb-4">4. Client Information</h2>
          <p>
            You are responsible for providing accurate information, documents, access, and approvals needed for your project. Delays in providing information may affect timelines.
          </p>

          <h2 className="text-xl font-bold mt-10 mb-4">5. Compliance and Platform Guidance</h2>
          <p>
            Mere Simplicity is not a government authority, legal practice, accounting firm, tax practitioner, or official representative of any government or payment platform unless expressly stated. We provide business support, guidance, preparation, and digital setup assistance.
          </p>

          <h2 className="text-xl font-bold mt-10 mb-4">6. Third-Party Platforms</h2>
          <p>
            Some services may depend on third-party platforms such as hosting providers, payment gateways, email tools, social platforms, booking tools, or government systems. Their own rules, approvals, pricing, and availability may apply.
          </p>

          <h2 className="text-xl font-bold mt-10 mb-4">7. Website Use</h2>
          <p>
            You may not misuse the website, submit spam, attempt to disrupt the site, or use the forms for unlawful, misleading, or harmful activity.
          </p>

          <h2 className="text-xl font-bold mt-10 mb-4">8. Contact</h2>
          <p>
            For questions about these terms, contact Mere Simplicity at Info@meresimplicity.com.
          </p>
        </div>
      </div>
    </LegalLayout>
  )
}
