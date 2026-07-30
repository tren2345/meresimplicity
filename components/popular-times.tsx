'use client'

import { useEffect, useState } from 'react'
import { Users } from 'lucide-react'
import { cn } from '@/lib/utils'

// Simulated data for each day of the week (0 = Sunday, 1 = Monday, etc.)
// Represents business hours from 07:00 to 18:00 (12 bars).
const popularTimesData = [
  // Sunday (Closed)
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  // Monday
  [0, 15, 35, 55, 75, 80, 85, 75, 60, 45, 20, 0],
  // Tuesday
  [0, 20, 40, 65, 85, 90, 95, 80, 55, 35, 15, 0],
  // Wednesday
  [0, 25, 50, 75, 90, 100, 95, 85, 65, 45, 25, 0],
  // Thursday
  [0, 20, 45, 65, 80, 90, 100, 90, 70, 50, 20, 0],
  // Friday
  [0, 30, 60, 85, 95, 100, 95, 85, 65, 40, 15, 0],
  // Saturday (Open half day)
  [0, 40, 70, 90, 100, 0, 0, 0, 0, 0, 0, 0],
]

export function PopularTimes() {
  const [mounted, setMounted] = useState(false)
  const [currentDay, setCurrentDay] = useState(1) // Default to Monday
  const [currentHour, setCurrentHour] = useState(11) // Default 11am

  useEffect(() => {
    setMounted(true)
    const updateTime = () => {
      const now = new Date()
      setCurrentDay(now.getDay())
      setCurrentHour(now.getHours())
    }
    updateTime()
    const interval = setInterval(updateTime, 60000) // update every minute
    return () => clearInterval(interval)
  }, [])

  if (!mounted) return null

  const data = popularTimesData[currentDay]
  // Business hours mapped to 07:00 -> index 0
  const currentBarIndex = currentHour >= 7 && currentHour <= 18 ? currentHour - 7 : -1

  // Format description
  let description = 'Usually not too busy'
  if (currentBarIndex !== -1) {
    const activity = data[currentBarIndex]
    if (activity === 0) description = 'Closed'
    else if (activity < 40) description = 'Usually not too busy'
    else if (activity < 70) description = 'Usually a little busy'
    else if (activity < 90) description = 'Usually as busy as it gets'
    else description = 'Usually very busy'
  } else {
    description = 'Closed'
  }

  const formatHour = (hour: number) => {
    const ampm = hour >= 12 ? 'p' : 'a'
    let h = hour % 12
    if (h === 0) h = 12
    return `${h}${ampm}`
  }

  const displayTime = currentBarIndex !== -1 ? `${formatHour(currentHour)}m` : 'Now'

  return (
    <div className="mt-6 pt-6 border-t border-border/70 pb-6">
      <div className="flex items-center gap-2 mb-6">
        <Users className="size-4 text-foreground/80" />
        <p className="text-sm font-medium text-foreground/90">
          <span className="font-bold">{displayTime}:</span> {description}
        </p>
      </div>

      <div className="relative h-20 flex items-end justify-between gap-1 sm:gap-1.5 px-1">
        {data.map((height, i) => {
          const isCurrent = i === currentBarIndex
          return (
            <div key={i} className="relative group w-full h-full flex items-end justify-center">
              {isCurrent && (
                <div className="absolute -top-6 w-px h-[calc(100%+1.5rem)] border-l border-dotted border-foreground/30 z-0" />
              )}
              <div
                className={cn(
                  "w-full max-w-[12px] rounded-sm transition-all duration-1000 ease-out z-10",
                  isCurrent ? "bg-foreground" : "bg-muted-foreground/30 hover:bg-muted-foreground/50",
                  height === 0 ? "opacity-0" : "opacity-100" // hide bars when 0
                )}
                style={{
                  height: `${height}%`,
                  transitionDelay: mounted ? `${i * 50}ms` : '0ms'
                }}
              />
            </div>
          )
        })}

        {/* X-axis labels */}
        <div className="absolute -bottom-6 inset-x-1 h-4 pointer-events-none">
          <span className="absolute text-[10px] text-muted-foreground transform -translate-x-1/2" style={{ left: `${(2/11)*100}%` }}>9a</span>
          <span className="absolute text-[10px] text-muted-foreground transform -translate-x-1/2" style={{ left: `${(5/11)*100}%` }}>12p</span>
          <span className="absolute text-[10px] text-muted-foreground transform -translate-x-1/2" style={{ left: `${(8/11)*100}%` }}>3p</span>
          <span className="absolute text-[10px] text-muted-foreground transform -translate-x-1/2" style={{ left: `${(11/11)*100}%` }}>6p</span>
        </div>
      </div>
    </div>
  )
}
