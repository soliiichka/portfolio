import { cn } from '@/lib/utils'

type DoodleProps = {
  className?: string
}

/* Hand-drawn ray paths (marker/crayon sketch look) for the pink burst */
const BURST_RAYS =
  'M59.8 53Q62.4 33.5 58.8 14.1M63.3 53.8Q70.2 41 77.2 28.1M65.6 55.8Q87.3 44.2 104.6 26.5M66.7 58.1Q79.4 54.9 92 51.1M66.8 61.5Q87.4 70 109.8 71M65.6 64.2Q77.9 73.8 90.6 83.2M62.9 66.4Q69.5 88.8 81.9 108.8M60.3 67Q61.3 81.7 61.7 96.6M56.7 66.2Q42.1 85 34.4 107.6M54.4 64.2Q41.6 73.2 29.4 83.2M53.3 61.9Q32.5 64.6 13.2 73M53.1 58.6Q41.7 55.9 30 54M54.5 55.7Q38.3 38.8 18 26.8M57.1 53.6Q52.6 43.2 47.7 32.9'

/* Irregular many-point burst shape for the sticker badge */
const STICKER_BURST =
  'M49.6 3.6L57.4 17.7L71.8 6.8L70.5 25L86.8 22.1L79 36L94.7 40.6L82.3 49.5L95.1 60.7L79.5 63.2L86.9 79.4L70.5 77L71.2 93.5L58 82.8L50.5 95.6L42.3 83.1L29.8 93.1L29.6 74.6L14.3 80L19.5 63.7L5.5 60L17.1 49.8L1.4 40L21 36L14.4 21L30 23.5L30 9L42 18.6Z'

export function StarburstDoodle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={cn('overflow-visible', className)}>
      <path d={BURST_RAYS} stroke="var(--blush)" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="60" cy="60" r="4.5" fill="var(--neon)" stroke="var(--blush)" strokeWidth="3" />
    </svg>
  )
}

export function SparkleDoodle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className={cn('overflow-visible', className)}>
      <path
        d="M50 7C53.5 31 68 45.5 93 50C68 54.5 53.5 69 50 93C46.5 69 32 54.5 7 50C32 45.5 46.5 31 50 7Z"
        stroke="var(--doodle-blue)"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <path
        d="M84 8V20M78 14H90"
        stroke="var(--doodle-blue)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="14" cy="84" r="3.5" fill="var(--blush)" />
    </svg>
  )
}

export function HeartDoodle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className={cn('overflow-visible', className)}>
      <path
        d="M50 86C24 66 12 49 13 32C14 18 25 11 36 13C43 14 48 19 50 27C52 19 57 14 64 13C75 11 86 18 87 32C88 49 76 66 50 86Z"
        stroke="var(--blush)"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <path
        d="M27 25C22 31 21 39 24 47"
        stroke="var(--doodle-blue)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function CurlDoodle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 120 80" fill="none" aria-hidden="true" className={cn('overflow-visible', className)}>
      <path
        d="M8 52C20 22 40 16 46 34C52 52 30 60 26 44C22 26 48 12 62 28C74 42 64 58 80 54C90 52 94 42 98 32"
        stroke="var(--doodle-blue)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="108" cy="24" r="4" fill="var(--blush)" />
    </svg>
  )
}

type StarStickerProps = {
  href: string
  label: string
  ariaLabel: string
  className?: string
}

export function StarSticker({ href, label, ariaLabel, className }: StarStickerProps) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={cn(
        'group relative inline-flex size-24 shrink-0 items-center justify-center transition-transform duration-300 ease-out hover:scale-[1.06] active:scale-95 md:size-32',
        className,
      )}
    >
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="absolute inset-0 size-full -rotate-6 drop-shadow-[0_18px_24px_rgba(17,17,17,0.16)] transition-transform duration-300 ease-out group-hover:rotate-3 group-focus-visible:rotate-3"
      >
        <path
          d={STICKER_BURST}
          strokeWidth="2"
          strokeLinejoin="round"
          className="fill-blush stroke-blush transition-colors duration-300 group-hover:fill-neon group-hover:stroke-neon group-focus-visible:fill-neon group-focus-visible:stroke-neon"
        />
      </svg>
      <span className="relative -rotate-6 text-sm font-semibold uppercase leading-none tracking-[0.12em] text-ink transition-transform duration-300 ease-out group-hover:rotate-0 group-focus-visible:rotate-0 md:text-base">
        {label}
      </span>
    </a>
  )
}
