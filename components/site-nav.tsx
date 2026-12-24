'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const items = [
  { id: 'cases', label: 'Кейсы' },
  { id: 'playground', label: 'Концепты' },
  { id: 'about', label: 'Обо мне' },
  { id: 'contact', label: 'Контакты' },
] as const

type SectionId = (typeof items)[number]['id']

export function SiteNav() {
  const [active, setActive] = useState<SectionId | null>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const doc = document.documentElement
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 8) {
        setActive('contact')
        return
      }

      const marker = window.innerHeight * 0.4
      let current: SectionId | null = null

      for (const item of items) {
        const element = document.getElementById(item.id)
        if (!element) continue
        const rect = element.getBoundingClientRect()
        if (rect.top <= marker && rect.bottom > marker) {
          current = item.id
          break
        }
      }

      setActive(current)
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return (
    <div className="pointer-events-none sticky top-3 z-50 flex justify-center px-2 md:top-6 md:px-4">
      <nav
        aria-label="Разделы портфолио"
        className="pointer-events-auto flex max-w-full items-center gap-0 rounded-full border border-line/70 bg-surface/60 p-1 shadow-[0_18px_50px_-26px_rgba(17,17,17,0.5)] backdrop-blur-md md:gap-0.5"
      >
        {items.map((item) => {
          const isActive = active === item.id
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActive(item.id)}
              aria-current={isActive ? 'location' : undefined}
              className={cn(
                'relative inline-flex h-8 min-w-0 shrink-0 items-center whitespace-nowrap rounded-full px-1.5 text-xs font-medium uppercase leading-none tracking-[0.01em] transition-colors sm:px-2.5 md:h-9 md:px-4 md:text-[11px] md:tracking-[0.14em]',
                isActive ? 'text-paper' : 'text-fog hover:text-ink',
              )}
            >
              {isActive ? (
                <motion.span
                  layoutId="site-nav-pill"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={reduceMotion ? { duration: 0 } : { type: 'spring', bounce: 0.18, duration: 0.5 }}
                />
              ) : null}
              <span className="relative z-10">{item.label}</span>
            </a>
          )
        })}
      </nav>
    </div>
  )
}
