'use client'

import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { CheckupProvider } from '@/components/checkup/checkup-context'
import { CheckupLayout } from '@/components/checkup/checkup-layout'

export default function CheckupPage() {
  return (
    <CheckupProvider>
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1 bg-background pt-32 pb-24 px-5 sm:px-8">
          <CheckupLayout />
        </main>
        <SiteFooter />
      </div>
    </CheckupProvider>
  )
}
