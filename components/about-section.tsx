'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import { useRef, useState, type ReactNode } from 'react'
import { EASE_OUT } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

type Tone = 'sky' | 'sand' | 'rose' | 'lime'

const reveals: Record<Tone, { src: string; alt: string; tone: string }> = {
  sky: {
    src: '/images/about-brutalism.jpg',
    alt: 'Архитектура в стиле брутализм',
    tone: 'bg-accent-sky',
  },
  sand: {
    src: '/images/about-covers.jpg',
    alt: 'Обложки музыкальных альбомов и виниловые пластинки',
    tone: 'bg-accent-sand',
  },
  rose: {
    src: '/images/about-dance.jpg',
    alt: 'Танцы и движение',
    tone: 'bg-accent-rose',
  },
  lime: {
    src: '/images/about-camino.jpg',
    alt: 'Путь Сантьяго',
    tone: 'bg-[#E4FF80]',
  },
}

function Asterisk({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      {[0, 45, 90, 135].map((angle) => (
        <line
          key={angle}
          x1="32"
          y1="4"
          x2="32"
          y2="60"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          transform={`rotate(${angle} 32 32)`}
        />
      ))}
    </svg>
  )
}

function Phrase({
  tone,
  active,
  onShow,
  onHide,
  onToggle,
  children,
}: {
  tone: Tone
  active: boolean
  onShow: (tone: Tone) => void
  onHide: () => void
  onToggle: (tone: Tone) => void
  children: ReactNode
}) {
  const lastPointerRef = useRef('mouse')

  return (
    <button
      type="button"
      onPointerDown={(event) => {
        lastPointerRef.current = event.pointerType
      }}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') onShow(tone)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') onHide()
      }}
      onFocus={(event) => {
        if (event.currentTarget.matches(':focus-visible')) onShow(tone)
      }}
      onBlur={onHide}
      onClick={() => {
        if (lastPointerRef.current === 'touch' || lastPointerRef.current === 'pen') {
          onToggle(tone)
        } else {
          onShow(tone)
        }
      }}
      aria-pressed={active}
      className={cn(
        'inline cursor-pointer rounded-[7px] box-decoration-clone px-1.5 py-0.5 text-center transition-[filter] duration-200 hover:brightness-95 focus-visible:brightness-95',
        reveals[tone].tone,
      )}
    >
      {children}
    </button>
  )
}

export function AboutSection() {
  const [active, setActive] = useState<Tone | null>(null)
  const reduceMotion = useReducedMotion()
  const current = active ? reveals[active] : null

  return (
    <section id="about" aria-labelledby="about-heading" className="w-full scroll-mt-28 px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <Reveal>
          <SectionHeading id="about-heading">Обо мне</SectionHeading>

          <p className="mt-8 text-pretty text-[clamp(1.05rem,2.1vw,1.6rem)] font-medium leading-[1.4] tracking-[-0.015em] text-ink md:mt-10 md:leading-[1.35]">
            Работала с B2B и B2C продуктами. Увлечена дизайном, изучением и внедрением новых идей, люблю сложное делать простым.
          </p>
        </Reveal>

        <div className="relative my-6 flex h-[190px] items-center justify-center md:my-8 md:h-[270px]">
          <AnimatePresence mode="wait" initial={false}>
            {current ? (
              <motion.figure
                key={active}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, rotate: -1.5, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, rotate: -1.5, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, rotate: -3, scale: 0.97 }}
                transition={{ duration: 0.32, ease: EASE_OUT }}
                className="relative z-10 w-[246px] overflow-hidden rounded-2xl border border-line bg-wash shadow-[0_34px_70px_-38px_rgba(17,17,17,0.6)] md:w-[360px]"
              >
                <Image
                  src={current.src}
                  alt={current.alt}
                  width={720}
                  height={540}
                  unoptimized
                  sizes="(min-width: 768px) 360px, 246px"
                  className="aspect-[4/3] w-full object-cover"
                />
              </motion.figure>
            ) : (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-center gap-3.5"
              >
                <Asterisk className="size-16 text-ink/20 md:size-20" />
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-fog/80">
                  Наведи на выделенные слова
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Reveal>
          <p className="text-pretty text-[clamp(1.05rem,2.1vw,1.6rem)] font-medium leading-[1.4] tracking-[-0.015em] text-ink md:leading-[1.35]">
            Вдохновляюсь{' '}
            <Phrase
              tone="sky"
              active={active === 'sky'}
              onShow={setActive}
              onHide={() => setActive(null)}
              onToggle={(tone) => setActive((value) => (value === tone ? null : tone))}
            >
              брутализмом
            </Phrase>{' '}
            в архитектуре и{' '}
            <Phrase
              tone="sand"
              active={active === 'sand'}
              onShow={setActive}
              onHide={() => setActive(null)}
              onToggle={(tone) => setActive((value) => (value === tone ? null : tone))}
            >
              обложками
            </Phrase>{' '}
            музыкальных альбомов. Собираю коллекцию винила. Преподаю{' '}
            <Phrase
              tone="rose"
              active={active === 'rose'}
              onShow={setActive}
              onHide={() => setActive(null)}
              onToggle={(tone) => setActive((value) => (value === tone ? null : tone))}
            >
              танцы
            </Phrase>
            . Прошла{' '}
            <Phrase
              tone="lime"
              active={active === 'lime'}
              onShow={setActive}
              onHide={() => setActive(null)}
              onToggle={(tone) => setActive((value) => (value === tone ? null : tone))}
            >
              путь Сантьяго
            </Phrase>
            .
          </p>
        </Reveal>
      </div>
    </section>
  )
}
