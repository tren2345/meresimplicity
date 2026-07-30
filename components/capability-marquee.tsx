const items = [
  'Website Services',
  'Business Systems',
  'Automation',
  'Marketing & Brand Growth',
  'Business Registration Support',
  'Operations Improvement',
  'Branding & Identity',
  'Sales Systems',
  'Online Store',
  'Full Digital Setup',
]

export function CapabilityMarquee() {
  return (
    <section
      aria-label="What we work on"
      className="relative border-y border-border bg-secondary/50 py-5"
    >
      <div className="marquee-paused overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track flex w-max items-center gap-10 pr-10">
          {[...items, ...items].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex items-center gap-10 font-mono text-[11px] tracking-[0.2em] uppercase text-muted-foreground"
            >
              {item}
              <span aria-hidden="true" className="size-1 rounded-full bg-accent" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
