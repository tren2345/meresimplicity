import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Instrument_Serif, Cinzel, Cormorant_Garamond } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
})

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
})

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant-garamond',
})

export const metadata: Metadata = {
  title: 'Mere Simplicity | Smart Solutions Made Simple',
  description:
    'Mere Simplicity helps businesses build stronger foundations through websites, business systems, automation, marketing, branding, and company registration guidance.',
  generator: 'v0.app',
  keywords: [
    'business websites',
    'business systems',
    'automation',
    'branding',
    'company registration South Africa',
    'digital business setup',
  ],
  openGraph: {
    title: 'Mere Simplicity | Smart Solutions Made Simple',
    description:
      'Build your business with us. Websites, systems, automation, marketing and business support — made simple.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#faf9f7',
  width: 'device-width',
  initialScale: 1,
}



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`bg-background ${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${cinzel.variable} ${cormorantGaramond.variable}`}
    >
      <body className="font-sans antialiased">
        {children}

        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
