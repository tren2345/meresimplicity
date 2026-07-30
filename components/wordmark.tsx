import { cn } from '@/lib/utils'

export function Wordmark({
  className,
  showText = true,
  inverted = false,
}: {
  className?: string
  showText?: boolean
  inverted?: boolean
}) {
  return (
    <span className={cn('group inline-flex items-center gap-2.5', className)}>
      <span
        aria-hidden="true"
        className={cn(
          'relative grid size-9 place-items-center rounded-[10px] text-[13px] font-bold tracking-tight transition-transform duration-500 group-hover:-rotate-6',
          inverted
            ? 'bg-primary-foreground text-primary'
            : 'bg-primary text-primary-foreground',
        )}
      >
        MS
        <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-accent transition-transform duration-500 group-hover:scale-125" />
      </span>
      {showText ? (
        <span className="flex flex-col leading-none">
          <span className="text-[13px] font-semibold tracking-[0.2em] uppercase">
            Mere Simplicity
          </span>
          <span className="mt-1 font-mono text-[9px] tracking-[0.18em] uppercase text-muted-foreground">
            Smart Solutions Made Simple
          </span>
        </span>
      ) : null}
      <span className="sr-only">Mere Simplicity — Smart Solutions Made Simple</span>
    </span>
  )
}
