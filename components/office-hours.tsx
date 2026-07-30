'use client'

import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const schedule = [
  { day: 'Sunday', hours: 'Closed', openHour: 0, closeHour: 0, isOpen: false },
  { day: 'Monday', hours: '07:30 – 17:00', openHour: 7.5, closeHour: 17, isOpen: true },
  { day: 'Tuesday', hours: '07:30 – 17:00', openHour: 7.5, closeHour: 17, isOpen: true },
  { day: 'Wednesday', hours: '07:30 – 17:00', openHour: 7.5, closeHour: 17, isOpen: true },
  { day: 'Thursday', hours: '07:30 – 17:00', openHour: 7.5, closeHour: 17, isOpen: true },
  { day: 'Friday', hours: '07:30 – 17:00', openHour: 7.5, closeHour: 17, isOpen: true },
  { day: 'Saturday', hours: '07:30 – 11:00', openHour: 7.5, closeHour: 11, isOpen: true },
]

export function OfficeHours() {
  const [mounted, setMounted] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [currentDayIdx, setCurrentDayIdx] = useState(1)
  const [currentHourFloat, setCurrentHourFloat] = useState(12)

  useEffect(() => {
    setMounted(true)
    const updateTime = () => {
      const now = new Date()
      setCurrentDayIdx(now.getDay())
      setCurrentHourFloat(now.getHours() + now.getMinutes() / 60)
    }
    updateTime()
    const interval = setInterval(updateTime, 60000)
    return () => clearInterval(interval)
  }, [])

  if (!mounted) return null

  const todaySchedule = schedule[currentDayIdx]
  
  // Determine if currently open
  const isCurrentlyOpen = todaySchedule.isOpen && 
                          currentHourFloat >= todaySchedule.openHour && 
                          currentHourFloat < todaySchedule.closeHour

  // Reorder days so today is first in the expanded list? 
  // The user image showed Friday first when it was Friday.
  // Or just standard Mon-Sun, but the prompt implies a dropdown.
  // The image shows: "Open now 07:30 - 17:00" as the header.
  // Inside the dropdown, it lists Friday, Saturday, Sunday, Monday, Tuesday, Wednesday.
  const reorderedSchedule = [
    ...schedule.slice(currentDayIdx),
    ...schedule.slice(0, currentDayIdx)
  ]

  return (
    <div className="mt-5 text-sm">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between gap-4 border-b border-border/70 pb-3"
      >
        <span className={cn("font-medium", isCurrentlyOpen ? "text-green-600 dark:text-green-400" : "text-destructive")}>
          {isCurrentlyOpen ? 'Open now' : 'Closed'}
        </span>
        <div className="flex items-center gap-2">
          <span className="font-medium">{todaySchedule.hours}</span>
          <ChevronDown className={cn("size-4 text-muted-foreground transition-transform duration-300", isOpen && "rotate-180")} />
        </div>
      </button>

      <div 
        className={cn(
          "grid transition-all duration-300 ease-in-out",
          isOpen ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <dl className="grid gap-3 pb-2">
            {reorderedSchedule.map((s, i) => {
              const isToday = i === 0;
              return (
                <div
                  key={s.day}
                  className={cn(
                    "flex items-center justify-between gap-4 transition-colors",
                    isToday ? "text-foreground font-medium" : "text-muted-foreground/60"
                  )}
                >
                  <dt>{s.day}</dt>
                  <dd>{s.hours}</dd>
                </div>
              )
            })}
          </dl>
        </div>
      </div>
    </div>
  )
}
