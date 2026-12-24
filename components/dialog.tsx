'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { EASE_OUT } from '@/lib/motion'
import { cn } from '@/lib/utils'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

type DialogProps = {
  open: boolean
  onClose: () => void
  labelledBy: string
  children: ReactNode
  panelClassName?: string
}

export function Dialog({ open, onClose, labelledBy, children, panelClassName }: DialogProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<ReactNode>(children)
  const onCloseRef = useRef(onClose)
  const reduceMotion = useReducedMotion()

  if (open) contentRef.current = children
  onCloseRef.current = onClose

  useEffect(() => {
    if (!open) return

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const { body, documentElement } = document
    const previousOverflow = body.style.overflow
    const previousPaddingRight = body.style.paddingRight
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth

    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`

    const focusFrame = window.requestAnimationFrame(() => panelRef.current?.focus({ preventScroll: true }))

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }

      if (event.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return

      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (element) => element.offsetParent !== null || element === document.activeElement,
      )

      if (focusable.length === 0) {
        event.preventDefault()
        panel.focus({ preventScroll: true })
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey) {
        if (active === first || active === panel || !panel.contains(active)) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last || active === panel) {
        event.preventDefault()
        first.focus()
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

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          key="dialog"
          className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: EASE_OUT }}
        >
          <div
            aria-hidden="true"
            onClick={() => onCloseRef.current()}
            className="absolute inset-0 bg-ink/60 backdrop-blur-[6px]"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            tabIndex={-1}
            initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.34, ease: EASE_OUT }}
            className={cn(
              'relative z-10 flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-[28px] border border-line bg-surface shadow-[0_40px_120px_-30px_rgba(17,17,17,0.55)] outline-none sm:max-h-[88svh] sm:rounded-[28px]',
              panelClassName,
            )}
          >
            <button
              type="button"
              onClick={() => onCloseRef.current()}
              aria-label="Закрыть окно"
              className="absolute right-3.5 top-3.5 z-30 inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface/90 text-ink shadow-sm backdrop-blur transition-colors hover:bg-wash md:right-5 md:top-5"
            >
              <X aria-hidden="true" className="size-[18px]" />
            </button>
            {contentRef.current}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
