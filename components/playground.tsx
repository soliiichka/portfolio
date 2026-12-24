'use client'

import { useReducedMotion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import Image from 'next/image'
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { concepts, type Concept } from '@/lib/content'
import { cn } from '@/lib/utils'
import { Lightbox } from './lightbox'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

// World units are CSS pixels at zoom 1. Each conceptual row loops horizontally with its own
// period and the stack of rows loops vertically, so the board is endless in all directions.
const ROW_HEIGHT = 240
const CARD_GAP = 24
const ROW_GAP = 28
const ROW_PITCH = ROW_HEIGHT + ROW_GAP
const ROW_STAGGER = 170
const MIN_ZOOM = 0.65
const MAX_ZOOM = 1.9
const DRAG_THRESHOLD = 6
const INERTIA_FRICTION = 320
const MAX_VELOCITY = 3.5 // px per ms, keeps a flick from spinning across many loops
const ZOOM_STEP = 1.28
const KEYBOARD_PAN = 80
const INITIAL_VIEW = { x: 24, y: 16, zoom: 1 }

type CanvasCard = { concept: Concept; index: number; width: number }
type CanvasRow = { stagger: number; period: number; cards: CanvasCard[] }

const canvasRows: CanvasRow[] = ([0, 1, 2] as const).map((row) => {
  const cards = concepts
    .map((concept, index) => ({ concept, index }))
    .filter(({ concept }) => concept.row === row)
    .map(({ concept, index }) => ({
      concept,
      index,
      width: Math.round((ROW_HEIGHT * concept.width) / concept.height),
    }))
  const period = cards.reduce((sum, card) => sum + card.width + CARD_GAP, 0)
  return { stagger: row % 2 === 1 ? ROW_STAGGER : 0, period, cards }
})

const BLOCK_HEIGHT = canvasRows.length * ROW_PITCH

type ViewState = { x: number; y: number; zoom: number }
type Copies = { x: number[]; y: number }
type StripSpec = { key: string; row: number; colCopy: number; rowCopy: number }

type Gesture = {
  mode: 'pan' | 'pinch'
  startX: number
  startY: number
  originX: number
  originY: number
  originZoom: number
  moved: boolean
  lastX: number
  lastY: number
  lastTime: number
  pinchDistance: number
  pinchLocalX: number
  pinchLocalY: number
  downTarget: EventTarget | null
}

const clampZoom = (value: number) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value))
const wrap = (value: number, period: number) => ((value % period) + period) % period

export function Playground() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [copies, setCopies] = useState<Copies>({ x: [2, 2, 2], y: 2 })
  const [zoomUi, setZoomUi] = useState({ atMin: false, atMax: false })
  const [dragging, setDragging] = useState(false)

  const reduceMotion = useReducedMotion()
  const viewportRef = useRef<HTMLDivElement>(null)
  const stripsRef = useRef<Map<string, HTMLDivElement>>(new Map())
  const viewRef = useRef<ViewState>({ ...INITIAL_VIEW })
  const copiesRef = useRef<Copies>({ x: [2, 2, 2], y: 2 })
  const zoomUiRef = useRef({ atMin: false, atMax: false })
  const velocityRef = useRef({ x: 0, y: 0 })
  const frameRef = useRef(0)
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map())
  const gestureRef = useRef<Gesture | null>(null)
  const initializedRef = useRef(false)

  const apply = useCallback(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const width = viewport.clientWidth
    const height = viewport.clientHeight
    if (width === 0 || height === 0) return

    const { x, y, zoom } = viewRef.current
    const blockScreen = BLOCK_HEIGHT * zoom
    const nextY = Math.max(2, Math.ceil(height / blockScreen) + 1)
    const nextX = canvasRows.map((row) =>
      Math.max(2, Math.ceil(width / (row.period * zoom)) + 1),
    )

    const previousCopies = copiesRef.current
    if (previousCopies.y !== nextY || previousCopies.x.some((count, i) => count !== nextX[i])) {
      copiesRef.current = { x: nextX, y: nextY }
      setCopies(copiesRef.current)
    }

    const nextUi = { atMin: zoom <= MIN_ZOOM + 0.001, atMax: zoom >= MAX_ZOOM - 0.001 }
    const previousUi = zoomUiRef.current
    if (previousUi.atMin !== nextUi.atMin || previousUi.atMax !== nextUi.atMax) {
      zoomUiRef.current = nextUi
      setZoomUi(nextUi)
    }

    const offsetY = wrap(y, blockScreen)
    stripsRef.current.forEach((strip) => {
      const rowIndex = Number(strip.dataset.row)
      const rowCopy = Number(strip.dataset.rowCopy)
      const colCopy = Number(strip.dataset.colCopy)
      const row = canvasRows[rowIndex]
      const periodScreen = row.period * zoom
      const offsetX = wrap(x, periodScreen)
      const screenX = offsetX - periodScreen + colCopy * periodScreen + row.stagger * zoom
      const screenY = offsetY - blockScreen + rowCopy * blockScreen + rowIndex * ROW_PITCH * zoom
      strip.style.transform = `translate3d(${screenX.toFixed(2)}px, ${screenY.toFixed(2)}px, 0) scale(${zoom})`
    })
  }, [])

  const cancelMotion = useCallback(() => {
    window.cancelAnimationFrame(frameRef.current)
    frameRef.current = 0
  }, [])

  const zoomAt = useCallback(
    (clientX: number, clientY: number, nextZoom: number) => {
      const viewport = viewportRef.current
      if (!viewport) return
      const rect = viewport.getBoundingClientRect()
      const pointX = clientX - rect.left
      const pointY = clientY - rect.top
      const view = viewRef.current
      const zoom = clampZoom(nextZoom)
      if (zoom === view.zoom) return
      view.x = pointX - (pointX - view.x) * (zoom / view.zoom)
      view.y = pointY - (pointY - view.y) * (zoom / view.zoom)
      view.zoom = zoom
      apply()
    },
    [apply],
  )

  const startInertia = useCallback(() => {
    let lastTime = performance.now()
    const step = (time: number) => {
      const dt = Math.min(48, time - lastTime)
      lastTime = time
      const velocity = velocityRef.current
      viewRef.current.x += velocity.x * dt
      viewRef.current.y += velocity.y * dt
      apply()
      const decay = Math.exp(-dt / INERTIA_FRICTION)
      velocity.x *= decay
      velocity.y *= decay
      if (Math.abs(velocity.x) > 0.02 || Math.abs(velocity.y) > 0.02) {
        frameRef.current = window.requestAnimationFrame(step)
      } else {
        frameRef.current = 0
      }
    }
    frameRef.current = window.requestAnimationFrame(step)
  }, [apply])

  const animateZoom = useCallback(
    (targetZoom: number) => {
      const viewport = viewportRef.current
      if (!viewport) return
      cancelMotion()
      const rect = viewport.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const startZoom = viewRef.current.zoom
      const endZoom = clampZoom(targetZoom)
      if (Math.abs(endZoom - startZoom) < 0.001) return
      if (reduceMotion) {
        zoomAt(centerX, centerY, endZoom)
        return
      }
      const startTime = performance.now()
      const duration = 180
      const step = (time: number) => {
        const progress = Math.min(1, (time - startTime) / duration)
        const eased = 1 - (1 - progress) ** 3
        const target = startZoom + (endZoom - startZoom) * eased
        const current = viewRef.current.zoom
        zoomAt(centerX, centerY, current + (target - current))
        frameRef.current = progress < 1 ? window.requestAnimationFrame(step) : 0
      }
      frameRef.current = window.requestAnimationFrame(step)
    },
    [cancelMotion, reduceMotion, zoomAt],
  )

  useLayoutEffect(() => {
    apply()
  })

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const observer = new ResizeObserver(() => apply())
    observer.observe(viewport)
    return () => observer.disconnect()
  }, [apply])

  useEffect(() => {
    if (initializedRef.current) return
    initializedRef.current = true
    const viewport = viewportRef.current
    if (!viewport) return
    const compact = viewport.clientWidth < 640
    viewRef.current = { x: INITIAL_VIEW.x, y: INITIAL_VIEW.y, zoom: compact ? 0.8 : INITIAL_VIEW.zoom }
    apply()
  }, [apply])

  useEffect(
    () => () => {
      cancelMotion()
    },
    [cancelMotion],
  )

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const handleWheel = (event: WheelEvent) => {
      event.preventDefault()
      cancelMotion()
      const delta = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY
      const sensitivity = event.ctrlKey ? 0.012 : 0.0018
      zoomAt(event.clientX, event.clientY, viewRef.current.zoom * Math.exp(-delta * sensitivity))
    }
    viewport.addEventListener('wheel', handleWheel, { passive: false })
    return () => viewport.removeEventListener('wheel', handleWheel)
  }, [cancelMotion, zoomAt])

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    const viewport = viewportRef.current
    if (!viewport) return

    cancelMotion()
    velocityRef.current = { x: 0, y: 0 }
    viewport.setPointerCapture(event.pointerId)
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY })

    const view = viewRef.current
    const activePointers = [...pointersRef.current.values()]

    if (activePointers.length === 1) {
      gestureRef.current = {
        mode: 'pan',
        startX: event.clientX,
        startY: event.clientY,
        originX: view.x,
        originY: view.y,
        originZoom: view.zoom,
        moved: false,
        lastX: event.clientX,
        lastY: event.clientY,
        lastTime: performance.now(),
        pinchDistance: 0,
        pinchLocalX: 0,
        pinchLocalY: 0,
        downTarget: event.target,
      }
      setDragging(true)
    } else if (activePointers.length === 2) {
      const rect = viewport.getBoundingClientRect()
      const [first, second] = activePointers
      const centerX = (first.x + second.x) / 2
      const centerY = (first.y + second.y) / 2
      gestureRef.current = {
        mode: 'pinch',
        startX: centerX,
        startY: centerY,
        originX: view.x,
        originY: view.y,
        originZoom: view.zoom,
        moved: true,
        lastX: centerX,
        lastY: centerY,
        lastTime: performance.now(),
        pinchDistance: Math.hypot(first.x - second.x, first.y - second.y) || 1,
        pinchLocalX: centerX - rect.left,
        pinchLocalY: centerY - rect.top,
        downTarget: null,
      }
    }
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const pointers = pointersRef.current
    if (!pointers.has(event.pointerId)) return
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })

    const gesture = gestureRef.current
    const viewport = viewportRef.current
    if (!gesture || !viewport) return
    const view = viewRef.current
    const activePointers = [...pointers.values()]

    if (gesture.mode === 'pinch' && activePointers.length >= 2) {
      const [first, second] = activePointers
      const distance = Math.hypot(first.x - second.x, first.y - second.y) || 1
      const rect = viewport.getBoundingClientRect()
      const centerX = (first.x + second.x) / 2 - rect.left
      const centerY = (first.y + second.y) / 2 - rect.top
      const zoom = clampZoom(gesture.originZoom * (distance / gesture.pinchDistance))
      const ratio = zoom / gesture.originZoom
      view.zoom = zoom
      view.x = centerX - (gesture.pinchLocalX - gesture.originX) * ratio
      view.y = centerY - (gesture.pinchLocalY - gesture.originY) * ratio
      apply()
      return
    }

    if (gesture.mode !== 'pan') return
    const dx = event.clientX - gesture.startX
    const dy = event.clientY - gesture.startY
    if (!gesture.moved && Math.hypot(dx, dy) > DRAG_THRESHOLD) gesture.moved = true
    view.x = gesture.originX + dx
    view.y = gesture.originY + dy

    const now = performance.now()
    const dt = Math.max(1, now - gesture.lastTime)
    const stepX = event.clientX - gesture.lastX
    const stepY = event.clientY - gesture.lastY
    const velocity = velocityRef.current
    velocity.x = velocity.x * 0.65 + (stepX / dt) * 0.35
    velocity.y = velocity.y * 0.65 + (stepY / dt) * 0.35
    gesture.lastX = event.clientX
    gesture.lastY = event.clientY
    gesture.lastTime = now
    apply()
  }

  const handlePointerEnd = (event: ReactPointerEvent<HTMLDivElement>, cancelled: boolean) => {
    const pointers = pointersRef.current
    if (!pointers.has(event.pointerId)) return
    pointers.delete(event.pointerId)
    const viewport = viewportRef.current
    if (viewport?.hasPointerCapture(event.pointerId)) {
      viewport.releasePointerCapture(event.pointerId)
    }

    const gesture = gestureRef.current
    const view = viewRef.current

    if (pointers.size === 1) {
      // A pinch that collapses into one finger continues as a drag, never as a tap.
      const remaining = [...pointers.values()][0]
      velocityRef.current = { x: 0, y: 0 }
      gestureRef.current = gesture
        ? {
            ...gesture,
            mode: 'pan',
            startX: remaining.x,
            startY: remaining.y,
            originX: view.x,
            originY: view.y,
            originZoom: view.zoom,
            moved: true,
            lastX: remaining.x,
            lastY: remaining.y,
            lastTime: performance.now(),
            downTarget: null,
          }
        : null
      return
    }
    if (pointers.size > 0) return

    gestureRef.current = null
    setDragging(false)
    if (!gesture) return

    if (cancelled || gesture.mode === 'pinch') {
      velocityRef.current = { x: 0, y: 0 }
      return
    }

    if (!gesture.moved) {
      velocityRef.current = { x: 0, y: 0 }
      const target =
        gesture.downTarget instanceof Element
          ? gesture.downTarget.closest<HTMLElement>('[data-concept-index]')
          : null
      if (target) {
        const index = Number(target.dataset.conceptIndex)
        if (Number.isInteger(index)) setActiveIndex(index)
      }
      return
    }

    if (reduceMotion) return
    const clampVelocity = (value: number) =>
      Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, value))
    velocityRef.current = {
      x: clampVelocity(velocityRef.current.x),
      y: clampVelocity(velocityRef.current.y),
    }
    startInertia()
  }

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const view = viewRef.current
    const step = KEYBOARD_PAN

    switch (event.key) {
      case 'ArrowLeft':
        view.x += step
        break
      case 'ArrowRight':
        view.x -= step
        break
      case 'ArrowUp':
        view.y += step
        break
      case 'ArrowDown':
        view.y -= step
        break
      case '+':
      case '=':
        animateZoom(view.zoom * ZOOM_STEP)
        return
      case '-':
      case '_':
        animateZoom(view.zoom / ZOOM_STEP)
        return
      case '0':
        cancelMotion()
        viewRef.current = { ...INITIAL_VIEW }
        break
      default:
        return
    }

    event.preventDefault()
    cancelMotion()
    apply()
  }

  const stripSpecs = useMemo(() => {
    const specs: StripSpec[] = []
    canvasRows.forEach((_, rowIndex) => {
      const colCopies = copies.x[rowIndex] ?? 2
      for (let rowCopy = 0; rowCopy < copies.y; rowCopy += 1) {
        for (let colCopy = 0; colCopy < colCopies; colCopy += 1) {
          specs.push({ key: `${rowIndex}-${rowCopy}-${colCopy}`, row: rowIndex, rowCopy, colCopy })
        }
      }
    })
    return specs
  }, [copies])

  return (
    <section
      id="playground"
      aria-labelledby="playground-heading"
      className="dot-grid relative w-full scroll-mt-28 overflow-hidden pb-10 pt-12 md:pb-14 md:pt-16"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 text-center md:px-8">
        <Reveal className="flex flex-col items-center text-center">
          <SectionHeading id="playground-heading">Концепты</SectionHeading>
          <p id="playground-hint" className="mt-4 text-sm leading-relaxed text-fog">
            Можно зумить, кликать и листать во все стороны.
          </p>
        </Reveal>
      </div>

      <Reveal className="relative mt-8 md:mt-10" delay={0.08}>
        <div
          ref={viewportRef}
          role="region"
          aria-label="Бесконечная доска концептов"
          aria-describedby="playground-hint"
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={(event) => handlePointerEnd(event, false)}
          onPointerCancel={(event) => handlePointerEnd(event, true)}
          onKeyDown={handleKeyDown}
          onDragStart={(event) => event.preventDefault()}
          className={cn(
            'relative h-[64vh] max-h-[680px] min-h-[420px] w-full touch-none select-none overflow-hidden overscroll-contain',
            dragging ? 'cursor-grabbing' : 'cursor-grab active:cursor-grabbing',
          )}
        >
          <div aria-hidden="true" className="absolute inset-0">
            {stripSpecs.map((spec) => (
              <div
                key={spec.key}
                data-row={spec.row}
                data-row-copy={spec.rowCopy}
                data-col-copy={spec.colCopy}
                ref={(node) => {
                  if (node) stripsRef.current.set(spec.key, node)
                  else stripsRef.current.delete(spec.key)
                }}
                className="absolute left-0 top-0 flex origin-top-left will-change-transform"
                style={{ height: ROW_HEIGHT, gap: CARD_GAP }}
              >
                {canvasRows[spec.row].cards.map(({ concept, index, width }) => (
                  <div
                    key={concept.id}
                    data-concept-index={index}
                    style={{ width, height: ROW_HEIGHT }}
                    className="group relative shrink-0 overflow-hidden rounded-[20px] border border-line bg-wash shadow-[0_18px_40px_-26px_rgba(17,17,17,0.45)]"
                  >
                    <Image
                      src={concept.image}
                      alt=""
                      fill
                      unoptimized
                      loading="eager"
                      draggable={false}
                      sizes="(min-width: 768px) 480px, 60vw"
                      className="pointer-events-none object-cover"
                    />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-ink/75 via-ink/15 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="font-serif text-2xl leading-none text-paper">
                        {concept.title}
                      </span>
                      <span className="pb-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-paper/80">
                        {concept.year}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div
          role="group"
          aria-label="Масштаб доски"
          className="absolute bottom-4 right-4 z-10 flex flex-col gap-2 md:bottom-6 md:right-6"
        >
          <button
            type="button"
            aria-label="Приблизить"
            disabled={zoomUi.atMax}
            onClick={() => animateZoom(viewRef.current.zoom * ZOOM_STEP)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface/90 text-ink shadow-[0_14px_30px_-20px_rgba(17,17,17,0.6)] backdrop-blur transition-colors hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper disabled:pointer-events-none disabled:opacity-40"
          >
            <Plus aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Отдалить"
            disabled={zoomUi.atMin}
            onClick={() => animateZoom(viewRef.current.zoom / ZOOM_STEP)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface/90 text-ink shadow-[0_14px_30px_-20px_rgba(17,17,17,0.6)] backdrop-blur transition-colors hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper disabled:pointer-events-none disabled:opacity-40"
          >
            <Minus aria-hidden="true" className="size-5" />
          </button>
        </div>
      </Reveal>

      <ul className="sr-only">
        {concepts.map((concept, index) => (
          <li key={concept.id}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setActiveIndex(index)}
            >
              {concept.title} — {concept.category}, {concept.year}. {concept.description}
            </button>
          </li>
        ))}
      </ul>

      <Lightbox items={concepts} index={activeIndex} onClose={() => setActiveIndex(null)} />
    </section>
  )
}
