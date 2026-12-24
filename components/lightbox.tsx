'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { Concept } from '@/lib/content'
import { EASE_OUT } from '@/lib/motion'

type LightboxProps = {
  items: Concept[]
  index: number | null
  onClose: () => void
}

export function Lightbox({ items, index, onClose }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastIndexRef = useRef(0)
  const onCloseRef = useRef(onClose)
  const reduceMotion = useReducedMotion()

  if (index !== null) lastIndexRef.current = index
  onCloseRef.current = onClose

  const concept = items[index ?? lastIndexRef.current] ?? items[0]
  const open = index !== null

  useEffect(() => {
    if (!open) return

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const { body, documentElement } = document
    const previousOverflow = body.style.overflow
    const previousPaddingRight = body.style.paddingRight
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth

    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`

    const focusFrame = window.requestAnimationFrame(() => closeRef.current?.focus({ preventScroll: true }))

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.cancelAnimationFrame(focusFrame)
      document.removeEventListener('keydown', handleKeyDown)
      body.style.overflow = previousOverflow
      body.style.paddingRight = previousPaddingRight
      previouslyFocused?.focus({ preventScroll: true })
    }
  }, [open])

  if (typeof document === 'undefined') return null

  const ratio = concept ? concept.width / concept.height : 1

  return createPortal(
    <AnimatePresence>
      {open && concept ? (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Концепт «${concept.title}»`}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: EASE_OUT }}
        >
          <div
            aria-hidden="true"
            onClick={() => onCloseRef.current()}
            className="absolute inset-0 cursor-zoom-out bg-ink/90 backdrop-blur-sm"
          />

          <motion.figure
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.26, ease: EASE_OUT }}
            className="relative z-10 overflow-hidden rounded-2xl bg-wash shadow-[0_40px_120px_-30px_rgba(0,0,0,0.75)]"
            style={{
              aspectRatio: `${concept.width} / ${concept.height}`,
              width: `min(92vw, calc(82svh * ${ratio.toFixed(4)}))`,
            }}
          >
            <Image
              key={concept.id}
              src={concept.image}
              alt={`Концепт «${concept.title}»: ${concept.category}`}
              fill
              unoptimized
              loading="eager"
              sizes="92vw"
              className="object-cover"
            />
          </motion.figure>

          <button
            ref={closeRef}
            type="button"
            onClick={() => onCloseRef.current()}
            aria-label="Закрыть окно"
            className="absolute right-4 top-4 z-20 inline-flex size-11 items-center justify-center rounded-full border border-paper/20 bg-paper/10 text-paper backdrop-blur transition-colors hover:bg-paper hover:text-ink sm:right-6 sm:top-6"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
