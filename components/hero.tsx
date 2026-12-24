'use client'

import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { ArrowUpRight, MousePointer2 } from 'lucide-react'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { profile } from '@/lib/content'
import { EASE_OUT } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { CurlDoodle, HeartDoodle, SparkleDoodle, StarburstDoodle } from './doodles'
import { GeorgianFlag } from './georgian-flag'

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.075, delayChildren: 0.06 },
  },
}

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
}

const avatarShadow = 'shadow-[0_36px_80px_-44px_rgba(17,17,17,0.6)]'
const avatarGlow = 'hover:shadow-[0_36px_80px_-44px_rgba(17,17,17,0.6),0_0_0_8px_var(--neon)] focus-visible:shadow-[0_36px_80px_-44px_rgba(17,17,17,0.6),0_0_0_8px_var(--neon)]'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const [showPhoto, setShowPhoto] = useState(false)
  const lastPointerRef = useRef('mouse')

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-x-clip px-5 pb-12 pt-8 md:pb-20 md:pt-12"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
        <StarburstDoodle className="doodle-drift absolute left-[2.5%] top-16 w-12 rotate-[-12deg] [--drift-duration:9s] sm:w-16 md:left-[7%] md:top-20 md:w-24" />
        <SparkleDoodle className="doodle-drift absolute right-[3%] top-24 w-10 rotate-[10deg] [--drift-duration:7.5s] [--drift-delay:-2s] sm:w-14 md:right-[9%] md:top-24 md:w-20" />
        <HeartDoodle className="doodle-drift absolute bottom-2 left-[5%] hidden w-14 rotate-[-8deg] [--drift-duration:7s] [--drift-delay:-3s] lg:left-[8%] lg:block lg:w-16" />
        <CurlDoodle className="doodle-drift absolute bottom-1 right-[5%] hidden w-20 rotate-[4deg] [--drift-duration:8.5s] [--drift-delay:-1.5s] lg:right-[8%] lg:block lg:w-24" />
      </div>

      <motion.div
        variants={container}
        initial={reduceMotion ? false : 'hidden'}
        animate="show"
        className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center"
      >
        <motion.div variants={item} className="flex items-center justify-center">
          <button
            type="button"
            aria-label={showPhoto ? 'Показать иллюстрацию-портрет' : 'Показать фотографию дизайнера'}
            title="Наведи или тапни, чтобы увидеть фото"
            onPointerDown={(event) => {
              lastPointerRef.current = event.pointerType
            }}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setShowPhoto(true)
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === 'mouse') setShowPhoto(false)
            }}
            onFocus={(event) => {
              if (event.currentTarget.matches(':focus-visible')) setShowPhoto(true)
            }}
            onBlur={() => setShowPhoto(false)}
            onClick={() => {
              if (lastPointerRef.current === 'touch' || lastPointerRef.current === 'pen') {
                setShowPhoto((value) => !value)
              } else {
                setShowPhoto(true)
              }
            }}
            className={cn(
              'group relative z-10 block size-40 shrink-0 cursor-pointer overflow-hidden rounded-full border border-line bg-wash transition-shadow duration-300 md:size-48',
              avatarShadow,
              avatarGlow,
            )}
          >
            <Image
              src="/images/portrait.png"
              alt="Чёрно-белая иллюстрация-портрет Ольги Ко в очках"
              fill
              priority
              unoptimized
              sizes="(min-width: 768px) 192px, 160px"
              className={cn(
                'scale-[1.15] translate-y-2 object-cover mix-blend-multiply transition-all duration-700 ease-out',
                showPhoto ? 'opacity-0' : 'opacity-100',
              )}
            />
            <Image
              src="/images/avatar-photo.jpg"
              alt="Фотография Ольги Ко"
              fill
              priority
              unoptimized
              sizes="(min-width: 768px) 192px, 160px"
              className={cn(
                'object-cover object-[50%_32%] transition-all duration-700 ease-out',
                showPhoto ? 'scale-[1.04] opacity-100' : 'scale-[1.1] opacity-0',
              )}
            />
          </button>
        </motion.div>

        <motion.p
          variants={item}
          className="mt-5 flex items-center justify-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-fog/80 md:mt-6"
        >
          <MousePointer2 aria-hidden="true" className="size-3" />
          Наведи или тапни по аватару
        </motion.p>

        <motion.h1
          id="hero-title"
          variants={item}
          className="mt-5 text-balance text-[clamp(2.5rem,8vw,4.25rem)] font-medium leading-[0.95] tracking-[-0.045em] text-ink"
        >
          {profile.name}
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-ink md:mt-5 md:text-xs"
        >
          <span>Продуктовый дизайнер</span>
          <span aria-hidden="true" className="text-fog">
            ·
          </span>
          <span className="inline-flex items-center gap-1.5">
            <GeorgianFlag className="h-3 w-4 rounded-[2px] ring-1 ring-line" />
            Минск
          </span>
        </motion.p>

        <motion.nav variants={item} aria-label="Ссылки профиля" className="mt-7">
          <ul className="flex flex-wrap items-center justify-center gap-2">
            {profile.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="group/link inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-surface px-4 text-[13px] font-medium text-ink transition-[background-color,border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-neon hover:shadow-[0_12px_22px_-14px_rgba(17,17,17,0.6)] focus-visible:border-ink focus-visible:bg-neon"
                >
                  {link.label}
                  {link.external ? (
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 text-fog transition-colors group-hover/link:text-ink"
                    />
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        </motion.nav>

        <motion.p
          variants={item}
          className="mt-7 max-w-xl text-pretty text-[15px] leading-relaxed text-fog md:text-base"
        >
          {profile.intro}
        </motion.p>
      </motion.div>
    </section>
  )
}
