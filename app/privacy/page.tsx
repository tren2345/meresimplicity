import Link from 'next/link'
import type { Metadata } from 'next'
import { LegalLayout } from '@/components/legal-layout'

export const metadata: Metadata = {
  title: 'Privacy Policy | Mere Simplicity',
  description: 'Privacy Policy for Mere Simplicity',
}

export default function PrivacyPolicy() {
  return (
    <LegalLayout>
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        
        <p className="text-eyebrow mb-4">Mere Simplicity</p>
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-4">
          Privacy Policy
        </h1>
        <p className="text-sm font-bold text-foreground mb-12">
          Last updated: July 2026
        </p>

        <div className="prose prose-sm sm:prose-base prose-neutral dark:prose-invert max-w-none space-y-6">
          <p>
            Mere Simplicity respects your privacy and is committed to protecting the personal information you share with us through this website.
          </p>
          <p>
            This Privacy Policy explains how we collect, use, store, and protect information when you visit our website, complete our Business Checkup form, contact us, book a consultation, request a service, submit business details, or interact with our digital tools and online resources.
          </p>
          <p>
            For the purpose of this policy, &quot;we&quot;, &quot;us&quot;, and &quot;our&quot; refer to Mere Simplicity. &quot;You&quot; refers to any visitor, client, potential client, business owner, representative, or person using this website.
          </p>
          <p>
            Mere Simplicity is based in South Africa and aims to handle personal information in line with South African privacy principles, including the Protection of Personal Information Act, 2013. The Information Regulator is the South African body established under POPIA.
          </p>

          <h2 className="text-xl font-bold mt-10 mb-4">1. Information We Collect</h2>
          <p>We may collect personal information that you voluntarily submit through our website forms, booking tools, WhatsApp links, social media links, or direct communication.</p>
          <p>This may include:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Full name</li>
            <li>Business name</li>
            <li>Email address</li>
            <li>Phone or WhatsApp number</li>
            <li>Country, province, state, city, or town</li>
            <li>Business type or industry</li>
            <li>Business stage</li>
            <li>Business goals</li>
            <li>Business problems or challenges</li>
            <li>Services you are interested in</li>
            <li>Current business assets, such as website, domain, logo, social media pages, business email, or CRM</li>
            <li>Budget range</li>
            <li>Timeline or urgency</li>
            <li>Preferred contact method</li>
            <li>Website or social media links</li>
            <li>Business registration or startup support details</li>
            <li>Marketing, automation, website, sales, operations, or system-related information</li>
            <li>Messages, notes, or extra details you choose to share</li>
            <li>Any other information you submit through our forms or communication channels</li>
          </ul>
          <p>We may also collect basic technical information, such as browser type, device type, pages visited, approximate usage data, and website interaction data to help us improve the website.</p>

          <h2 className="text-xl font-bold mt-10 mb-4">2. Business Checkup and Diagnostic Form</h2>
          <p>Our website may include a Smart Business Checkup or Business Diagnostic Form.</p>
          <p>This form is designed to help us understand your business better and recommend a suitable service path. The form may ask guided questions about your business stage, industry, current assets, business problems, tools, systems, goals, budget, and timeline.</p>
          <p>Based on your answers, the form may generate:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>A business readiness score</li>
            <li>A readiness level</li>
            <li>A recommended service path</li>
            <li>Suggested next steps</li>
            <li>Missing business essentials</li>
            <li>A project brief</li>
            <li>An internal admin summary for Mere Simplicity</li>
          </ul>
          <p>These results are intended to guide consultation and service recommendation. They are not financial, legal, tax, compliance, or professional business advice.</p>

          <h2 className="text-xl font-bold mt-10 mb-4">3. How We Use Your Information</h2>
          <p>We use the information you share with us to:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Respond to your enquiries</li>
            <li>Contact you about your business checkup submission</li>
            <li>Recommend suitable Mere Simplicity services</li>
            <li>Prepare a project brief or action report</li>
            <li>Communicate through WhatsApp, email, calls, or social media</li>
            <li>Book consultations</li>
            <li>Provide website, branding, marketing, automation, systems, or business support services</li>
            <li>Understand your business needs</li>
            <li>Improve our website and user experience</li>
            <li>Protect the website from spam, abuse, or misuse</li>
            <li>Keep records of enquiries and project communication</li>
            <li>Send relevant updates where appropriate</li>
          </ul>
          <p>We do not sell your personal information.</p>

          <h2 className="text-xl font-bold mt-10 mb-4">4. Business Registration and Compliance Support</h2>
          <p>If you request business registration support, startup guidance, tender support, tax guidance, company profile support, or compliance-related assistance, we may collect details related to your business status and needs.</p>
          <p>This may include whether your business is registered, whether you need documents, whether you require startup structure, or whether you need support preparing business information.</p>
          <p>Mere Simplicity may provide guidance and support, but we are not a government authority. Official registrations and compliance processes must follow the correct legal and government procedures.</p>

          <h2 className="text-xl font-bold mt-10 mb-4">5. Form Submissions</h2>
          <p>Our website may use third-party form services such as Formspree to receive and process form submissions.</p>
          <p>When you submit a form, your information may be securely transmitted through that service so that we can receive, review, and respond to your enquiry. Formspree describes itself as a form backend and email service for HTML and JavaScript forms, and its platform can validate submissions, send notifications, and save submissions in an inbox.</p>
          <p>We use form information only for business communication, service recommendation, project preparation, and support.</p>

          <h2 className="text-xl font-bold mt-10 mb-4">6. Bookings and Third-Party Tools</h2>
          <p>Our website may include links or embedded tools from third-party platforms such as:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Cal.com</li>
            <li>WhatsApp</li>
            <li>Instagram</li>
            <li>TikTok</li>
            <li>Google services</li>
            <li>Website hosting providers</li>
            <li>Analytics tools</li>
            <li>Form submission tools</li>
          </ul>
          <p>When you use these third-party services, their own privacy policies and terms may apply. Cal.com, for example, has its own privacy policy covering how it handles data connected to scheduling and related services.</p>
          <p>We are not responsible for the privacy practices of websites, apps, or platforms that we do not control.</p>

          <h2 className="text-xl font-bold mt-10 mb-4">7. WhatsApp and Social Media Communication</h2>
          <p>If you contact us through WhatsApp, Instagram, TikTok, or any other social platform, your interaction may also be subject to that platform&apos;s own privacy policy.</p>
          <p>We may use WhatsApp or social media to:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Respond to enquiries</li>
            <li>Follow up on form submissions</li>
            <li>Discuss project requirements</li>
            <li>Share consultation details</li>
            <li>Send updates related to your request</li>
          </ul>
          <p>You should avoid sending information through social media or messaging platforms if you are uncomfortable with those platforms processing your data.</p>

          <h2 className="text-xl font-bold mt-10 mb-4">8. Cookies and Website Analytics</h2>
          <p>Our website may use cookies or similar technologies to:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Improve website functionality</li>
            <li>Remember preferences</li>
            <li>Understand visitor behavior</li>
            <li>Measure website performance</li>
            <li>Improve content and user experience</li>
            <li>Protect the website from spam or misuse</li>
          </ul>
          <p>You can disable cookies in your browser settings. Some website features may not work correctly if cookies are blocked.</p>

          <h2 className="text-xl font-bold mt-10 mb-4">9. How We Share Information</h2>
          <p>We may share your information only when necessary, including:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>With trusted team members or service providers who help operate the website, forms, bookings, communication, or project delivery</li>
            <li>With third-party platforms used for forms, bookings, email, hosting, analytics, or communication</li>
            <li>When required by law</li>
            <li>When necessary to protect our rights, users, website, business, or security</li>
            <li>When you give consent</li>
          </ul>
          <p>We do not sell your personal information.</p>

          <h2 className="text-xl font-bold mt-10 mb-4">10. Data Security</h2>
          <p>We take reasonable steps to protect the personal information submitted through our website.</p>
          <p>These steps may include secure form handling, trusted service providers, controlled access, and careful internal handling of submitted data.</p>
          <p>However, no online system is perfectly secure. You should avoid submitting highly sensitive information through website forms if you are not comfortable doing so.</p>

          <h2 className="text-xl font-bold mt-10 mb-4">11. Data Retention</h2>
          <p>We keep personal information only for as long as necessary for:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Responding to enquiries</li>
            <li>Business checkup follow-up</li>
            <li>Project communication</li>
            <li>Service delivery</li>
            <li>Record keeping</li>
            <li>Legal or administrative purposes</li>
            <li>Website management</li>
            <li>Security and spam prevention</li>
          </ul>
          <p>You may request that we delete your personal information where applicable.</p>

          <h2 className="text-xl font-bold mt-10 mb-4">12. Automated Scores and Recommendations</h2>
          <p>Our Business Checkup form may generate automated scores, readiness levels, recommended services, and suggested next steps based on your selected answers.</p>
          <p>These automated results are used to help us understand your needs and guide the consultation process.</p>
          <p>They should not be treated as final professional advice. A proper recommendation may still require direct discussion, review, and confirmation.</p>

          <h2 className="text-xl font-bold mt-10 mb-4">13. Children and Young People</h2>
          <p>This website is intended for business owners, entrepreneurs, organizations, and people seeking business or digital support.</p>
          <p>We do not intentionally collect personal information from children without appropriate consent from a parent or guardian.</p>
          <p>If we become aware that a child has submitted personal information without appropriate consent, we may delete that information.</p>

          <h2 className="text-xl font-bold mt-10 mb-4">14. Your Rights</h2>
          <p>Depending on your location and applicable privacy laws, you may have the right to:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Request access to your personal information</li>
            <li>Ask us to correct inaccurate information</li>
            <li>Ask us to delete your personal information</li>
            <li>Withdraw consent where processing is based on consent</li>
            <li>Ask how your information is used</li>
            <li>Object to certain uses of your information where applicable</li>
          </ul>
          <p>To exercise these rights, contact us using the details below.</p>

          <h2 className="text-xl font-bold mt-10 mb-4">15. South African Privacy Notice</h2>
          <p>Mere Simplicity is based in South Africa.</p>
          <p>Where applicable, we aim to handle personal information in line with South African privacy principles, including the Protection of Personal Information Act, 2013.</p>
          <p>You may contact us if you have questions about how your personal information is collected, used, stored, or deleted.</p>

          <h2 className="text-xl font-bold mt-10 mb-4">16. Changes to This Policy</h2>
          <p>We may update this Privacy Policy from time to time to reflect changes in our website, services, forms, tools, or legal requirements.</p>
          <p>When we update this policy, we will change the &quot;Last updated&quot; date above.</p>

          <h2 className="text-xl font-bold mt-10 mb-4">17. Contact Us</h2>
          <p>If you have questions about this Privacy Policy or how your personal information is handled, contact us at:</p>
          <p>
            <strong>Email:</strong> Info@meresimplicity.com<br/>
            <strong>WhatsApp:</strong> 065 281 5190<br/>
            <strong>Website:</strong> https://meresimplicity.com<br/>
            <strong>Business:</strong> Mere Simplicity (Smart Solutions Made Simple)
          </p>
        </div>
      </div>
    </LegalLayout>
  )
}
