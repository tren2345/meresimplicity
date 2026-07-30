'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, useSpring, useMotionTemplate, useMotionValue } from 'framer-motion'
import { ArrowRight, Rocket } from 'lucide-react'
import { cn } from '@/lib/utils'

// Animated SVG for Discover (Clipboard)
const AnimatedClipboard = ({ active }: { active: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6">
    <motion.path 
      d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" 
      initial={{ pathLength: 0, opacity: 0.2 }}
      animate={{ pathLength: active ? 1 : 0, opacity: active ? 1 : 0.2 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
    />
    <motion.rect 
      x="8" y="2" width="8" height="4" rx="1" ry="1"
      initial={{ opacity: 0.2 }}
      animate={{ opacity: active ? 1 : 0.2 }}
    />
    <motion.path 
      d="M9 14l2 2 4-4" 
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: active ? 1 : 0, opacity: active ? 1 : 0 }}
      transition={{ duration: 0.5, delay: active ? 1 : 0 }}
    />
  </svg>
)

// Animated SVG for Strategy (Compass)
const AnimatedCompass = ({ active }: { active: boolean }) => (
  <div className="relative">
    <motion.svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6 relative z-10"
      animate={{ rotate: active ? [0, 15, -10, 5, 0] : 0 }}
      transition={{ duration: 2, ease: "easeInOut", repeat: active ? Infinity : 0, repeatDelay: 1 }}
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </motion.svg>
    <motion.svg viewBox="0 0 40 40" className="absolute -inset-2 size-10 -z-10 text-accent/50"
      initial={{ opacity: 0, rotate: 0 }}
      animate={{ opacity: active ? 1 : 0, rotate: active ? 360 : 0 }}
      transition={{ duration: 10, ease: "linear", repeat: Infinity }}
    >
      <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
    </motion.svg>
  </div>
)

// Animated SVG for Launch (Rocket)
const AnimatedRocket = ({ active }: { active: boolean }) => (
  <motion.div 
    className="relative"
    animate={{ y: active ? [0, -10, 0] : 0 }}
    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6 relative z-10">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" />
      <path d="M22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2 22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2z" />
      
      {/* Ignited flame */}
      <motion.path 
        d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" 
        stroke="#f97316"
        initial={{ opacity: 0, scaleY: 0 }}
        animate={{ opacity: active ? [0.5, 1, 0.5] : 0, scaleY: active ? [0.8, 1.2, 0.8] : 0 }}
        transition={{ duration: 0.5, repeat: Infinity }}
        className="origin-top"
      />
    </svg>
    
    {/* Smoke particles */}
    {active && (
      <>
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bottom-0 left-1/2 size-1.5 rounded-full bg-foreground/20 -translate-x-1/2 -z-10"
            initial={{ opacity: 1, y: 0, x: "-50%", scale: 1 }}
            animate={{ 
              opacity: 0, 
              y: 20 + Math.random() * 15, 
              x: `calc(-50% + ${Math.random() * 30 - 15}px)`,
              scale: 2
            }}
            transition={{ duration: 1 + Math.random(), repeat: Infinity, delay: Math.random() }}
          />
        ))}
      </>
    )}
  </motion.div>
)

const steps = [
  {
    num: "01",
    title: 'Discover',
    body: 'Understand your business, identify gaps, and uncover opportunities.',
    icon: AnimatedClipboard,
  },
  {
    num: "02",
    title: 'Strategy',
    body: 'Receive a tailored roadmap with clear priorities and practical next steps.',
    icon: AnimatedCompass,
  },
  {
    num: "03",
    title: 'Launch',
    body: 'Bring your website, systems, branding, and automation together into one cohesive business foundation.',
    icon: AnimatedRocket,
  },
]

const ProcessCard = ({ 
  step, 
  index, 
  activeStep 
}: { 
  step: typeof steps[0], 
  index: number, 
  activeStep: number 
}) => {
  const isCurrent = activeStep === index;
  
  let mouseX = useMotionValue(0);
  let mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    let { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.15,
        type: "spring",
        bounce: 0.4
      }}
      className="relative flex-1 h-full"
    >
      <div 
        className={cn(
          "group relative h-full rounded-[1.5rem] border bg-card p-7 sm:p-9 transition-all duration-500 overflow-hidden",
          "hover:-translate-y-2 hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.3)] hover:border-foreground/30 hover:opacity-100 hover:saturate-100",
          isCurrent 
            ? "border-accent opacity-100 saturate-100 shadow-[0_0_30px_-10px_var(--color-accent, theme(colors.accent.DEFAULT))] ring-1 ring-accent/30"
            : "border-border opacity-50 saturate-[0.5]"
        )}
        onMouseMove={handleMouseMove}
      >
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-[1.5rem] opacity-0 transition duration-300 group-hover:opacity-100"
          style={{
            background: useMotionTemplate`
              radial-gradient(
                400px circle at ${mouseX}px ${mouseY}px,
                var(--color-accent, rgba(100,100,100,0.1)) 0%,
                transparent 15%
              )
            `,
          }}
        />
        
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <span className={cn(
              "grid size-14 place-items-center rounded-xl transition-all duration-500 group-hover:scale-110",
              isCurrent ? "bg-accent/20 text-accent-foreground" : "bg-secondary text-muted-foreground"
            )}>
              <step.icon active={isCurrent} />
            </span>
            
            <div className="flex flex-col items-end overflow-hidden">
              <motion.span 
                key={isCurrent ? 'active' : 'inactive'}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className={cn(
                  "font-mono text-sm tabular-nums transition-colors duration-500",
                  isCurrent ? "text-foreground font-bold" : "text-muted-foreground"
                )}
              >
                {isCurrent ? step.num : "00"}
              </motion.span>
            </div>
          </div>
          
          <h3 className="mt-8 text-xl font-semibold tracking-tight group-hover:text-accent transition-colors duration-300">
            {step.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">
            {step.body}
          </p>
          
          <div className="mt-6 flex items-center text-xs font-semibold text-accent opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
            Learn more <ArrowRight className="ml-1 size-3" />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 60%", "end 60%"]
  })

  const activeStepRaw = useTransform(scrollYProgress, [0, 0.33, 0.66, 1], [0, 1, 2, 3])
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    return activeStepRaw.on("change", (v) => {
      setActiveStep(Math.floor(v))
    })
  }, [activeStepRaw])

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <section aria-labelledby="process-heading" className="py-24 sm:py-32 relative overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl px-5 sm:px-8" ref={containerRef}>
        
        {/* Animated Flow Header */}
        <div className="flex flex-col items-center justify-center text-center mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-8"
          >
            <span>Business</span>
            <div className="flex gap-1">
              <motion.span className="size-1 rounded-full bg-accent" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: 0 }} />
              <motion.span className="size-1 rounded-full bg-accent" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: 0.2 }} />
              <motion.span className="size-1 rounded-full bg-accent" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: 0.4 }} />
            </div>
            <span>Checkup</span>
            <div className="flex gap-1">
              <motion.span className="size-1 rounded-full bg-accent" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: 0.6 }} />
              <motion.span className="size-1 rounded-full bg-accent" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: 0.8 }} />
              <motion.span className="size-1 rounded-full bg-accent" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: 1 }} />
            </div>
            <span>Growth</span>
          </motion.div>

          <motion.h2
            id="process-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="max-w-2xl text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-balance"
          >
            A calm journey from unsure to setup.
          </motion.h2>
        </div>

        {/* Timeline & Cards */}
        <div className="relative">
          
          {/* Horizontal Line (Desktop) */}
          <div className="hidden lg:block absolute top-7 left-[16%] right-[16%] h-0.5 bg-border -z-10 rounded-full">
            <motion.div 
              className="absolute inset-y-0 left-0 bg-accent origin-left rounded-full"
              style={{ scaleX }}
            />
          </div>

          {/* Vertical Line (Mobile) */}
          <div className="lg:hidden absolute top-0 bottom-0 left-[27px] w-0.5 bg-border -z-10 rounded-full">
            <motion.div 
              className="absolute inset-x-0 top-0 bg-accent origin-top rounded-full"
              style={{ scaleY: scaleX }}
            />
          </div>

          <div className="grid gap-12 lg:grid-cols-3 lg:gap-8">
            {steps.map((step, i) => (
              <div key={step.title} className="relative flex flex-col lg:block h-full">
                
                {/* Timeline Nodes */}
                <div className="absolute left-[-17px] top-4 lg:left-1/2 lg:-top-[34px] lg:-translate-x-1/2 z-0">
                  <motion.div 
                    className={cn(
                      "size-4 rounded-full border-2 transition-colors duration-500",
                      activeStep >= i ? "border-accent bg-accent" : "border-border bg-background"
                    )}
                    animate={{
                      scale: activeStep === i ? [1, 1.3, 1] : 1,
                      boxShadow: activeStep === i ? "0 0 20px 2px var(--color-accent, rgba(100,100,100,0.5))" : "none"
                    }}
                    transition={{ duration: 1.5, repeat: activeStep === i ? Infinity : 0 }}
                  />
                </div>

                <ProcessCard 
                  step={step} 
                  index={i} 
                  activeStep={activeStep} 
                />
              </div>
            ))}
          </div>
        </div>

        {/* Final Growth State */}
        <motion.div
          className="mt-20 flex justify-center h-20"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={activeStep >= 3 ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-accent/40 bg-accent/10 px-8 py-3 shadow-[0_0_30px_-5px_var(--color-accent,rgba(100,100,100,0.2))] backdrop-blur-sm relative overflow-hidden">
             {/* Subtle confetti */}
            <motion.div 
              className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=')] opacity-50"
              animate={{ backgroundPosition: ["0px 0px", "0px 100px"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            />
            <Rocket className="size-5 text-accent animate-bounce" />
            <span className="font-serif text-xl font-semibold tracking-tight">✓ Business Ready</span>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
