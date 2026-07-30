import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import {
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
  XIcon,
} from '@/components/social-icons'

const socials = [
  { label: 'Instagram', icon: InstagramIcon, href: 'https://www.instagram.com/mere.simplicity' },
  { label: 'TikTok', icon: TikTokIcon, href: 'https://www.tiktok.com/@yynnb0' },
  { label: 'WhatsApp', icon: WhatsAppIcon, href: 'https://wa.me/27652815190' },
  { label: 'X', icon: XIcon, href: 'https://x.com/ithole_b' },
]

export function SiteFooter() {
  return (
    <footer className="bg-background text-foreground pt-16 pb-8">
      {/* Social Icons */}
      <div className="flex justify-center gap-6 mb-12">
        {socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={social.label}
            className="grid size-10 place-items-center rounded-md border border-border/50 bg-secondary/20 text-muted-foreground transition-all duration-300 hover:border-foreground/30 hover:text-foreground"
          >
            <social.icon className="size-4" />
          </a>
        ))}
      </div>
      
      <div className="border-t border-border/40 mb-16 max-w-[90rem] mx-auto"></div>

      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        
        {/* Final CTA */}
        <div className="flex flex-col items-center justify-center text-center gap-8 border-b border-border/40 pb-16 mb-16">
          <h2 className="max-w-xl text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-balance">
            Ready to build your business{' '}
            <span className="font-serif font-normal italic text-muted-foreground">with us</span>?
          </h2>
          <Link
            href="/#checkup"
            className="group inline-flex items-center gap-2 rounded-full bg-foreground px-8 py-4 text-base font-semibold text-background transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-xl hover:bg-foreground/90"
          >
            Start Checkup
            <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          {/* Col 1 */}
          <div className="flex flex-col gap-5">
            <Image 
              src="/media/logo.PNG" 
              alt="Mere Simplicity" 
              width={80} 
              height={32} 
              className="object-contain h-8 w-auto dark:invert" 
            />
            <div className="mt-2">
              <h3 className="font-bold text-base">Mere Simplicity</h3>
              <p className="text-sm text-muted-foreground mt-1">Smart Solutions Made Simple</p>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mt-2 max-w-[250px]">
              Helping businesses grow through websites, systems, automation,
            </p>
          </div>

          {/* Col 2 */}
          <div>
            <h3 className="font-bold text-sm mb-6">Services</h3>
            <ul className="space-y-4">
              <li><Link href="/services/website-design" className="text-sm font-medium text-foreground/80 hover:text-foreground">Website Design</Link></li>
              <li><Link href="/services/business-registration" className="text-sm font-medium text-foreground/80 hover:text-foreground">Business Registration Support</Link></li>
              <li><Link href="/services/branding" className="text-sm font-medium text-foreground/80 hover:text-foreground">Branding</Link></li>
              <li><Link href="/services/marketing" className="text-sm font-medium text-foreground/80 hover:text-foreground">Marketing</Link></li>
              <li><Link href="/services/automation" className="text-sm font-medium text-foreground/80 hover:text-foreground">Automation</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h3 className="font-bold text-sm mb-6">Popular</h3>
            <ul className="space-y-4">
              <li><Link href="/services/business-registration" className="text-sm font-medium text-foreground/80 hover:text-foreground">Company Setup Guidance</Link></li>
              <li><Link href="/services/website-design" className="text-sm font-medium text-foreground/80 hover:text-foreground">Website Services</Link></li>
              <li><Link href="/services/marketing" className="text-sm font-medium text-foreground/80 hover:text-foreground">Google Business Profile</Link></li>
              <li><Link href="/services/crm" className="text-sm font-medium text-foreground/80 hover:text-foreground">CRM Setup</Link></li>
              <li><Link href="/services/ecommerce" className="text-sm font-medium text-foreground/80 hover:text-foreground">Online Store</Link></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h3 className="font-bold text-sm mb-6">Contact</h3>
            <ul className="space-y-4">
              <li><a href="mailto:info@meresimplicity.com" className="text-sm font-medium text-foreground/80 hover:text-foreground">Info@meresimplicity.com</a></li>
              <li><a href="tel:0652815190" className="text-sm font-medium text-foreground/80 hover:text-foreground">0652815190</a></li>
              <li><Link href="/" className="text-sm font-medium text-foreground/80 hover:text-foreground">meresimplicity.com</Link></li>
            </ul>
            <h3 className="font-bold text-sm mt-8 mb-4">Office Hours</h3>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li className="font-medium">Mon - Fri: 09:00 - 17:00</li>
              <li className="font-medium">Sun & Public Holidays: Closed</li>
            </ul>
          </div>
        </div>

        {/* Quick Links and Legal Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="font-bold text-sm mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link href="/" className="text-sm font-medium text-foreground/80 hover:text-foreground">Home</Link></li>
              <li><Link href="/#checkup" className="text-sm font-medium text-foreground/80 hover:text-foreground">Checkup</Link></li>
              <li><Link href="/#services" className="text-sm font-medium text-foreground/80 hover:text-foreground">Services</Link></li>
              <li><Link href="/founder" className="text-sm font-medium text-foreground/80 hover:text-foreground">Founder</Link></li>
              <li><Link href="/#feedback" className="text-sm font-medium text-foreground/80 hover:text-foreground">Feedback</Link></li>
              <li><Link href="/#faq" className="text-sm font-medium text-foreground/80 hover:text-foreground">FAQ</Link></li>
              <li><Link href="/#contact" className="text-sm font-medium text-foreground/80 hover:text-foreground">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-sm mb-6">Legal</h3>
            <ul className="space-y-4">
              <li><Link href="/privacy" className="text-sm font-medium text-foreground/80 hover:text-foreground">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-sm font-medium text-foreground/80 hover:text-foreground">Terms of Service</Link></li>
              <li><Link href="/compliance" className="text-sm font-medium text-foreground/80 hover:text-foreground">Compliance Notice</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/40 pt-8">
          <p className="text-sm font-medium text-foreground/80">
            © 2026 Mere Simplicity. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
