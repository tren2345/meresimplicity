import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'

export function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-background font-sans selection:bg-accent/20">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="mx-auto max-w-4xl px-5 py-6 flex items-center justify-between sm:px-8">
          <Link 
            href="/" 
            className="group flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            <span className="hidden sm:inline">Back to Home</span>
          </Link>
          <Link href="/" className="absolute left-1/2 -translate-x-1/2">
            <Image 
              src="/media/logo.PNG" 
              alt="Mere Simplicity" 
              width={160} 
              height={40} 
              className="h-6 w-auto dark:invert transition-opacity hover:opacity-80" 
            />
          </Link>
          <div className="w-10 sm:w-24" /> {/* Spacer for centering */}
        </div>
      </header>

      {children}
    </main>
  )
}
