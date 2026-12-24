import { cn } from '@/lib/utils'

export function ProjectMark({ kind, className }: { kind: 'orbit' | 'plata'; className?: string }) {
  if (kind === 'orbit') {
    return (
      <span
        aria-hidden="true"
        style={{ backgroundColor: '#5b4be8', color: '#ffffff' }}
        className={cn(
          'inline-flex size-10 items-center justify-center rounded-[12px] shadow-[0_12px_26px_-12px_rgba(17,17,17,0.6)] md:size-11 md:rounded-[14px]',
          className,
        )}
      >
        <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="8.4" ry="4" transform="rotate(-28 12 12)" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="2.3" fill="currentColor" />
          <circle cx="18.4" cy="8.4" r="1" fill="currentColor" />
        </svg>
      </span>
    )
  }

  return (
    <span
      aria-hidden="true"
      style={{ backgroundColor: '#ff5a1f', color: '#ffffff' }}
      className={cn(
        'inline-flex size-10 items-center justify-center rounded-[12px] text-[9px] font-bold tracking-[0.12em] shadow-[0_12px_26px_-12px_rgba(17,17,17,0.5)] md:size-11 md:rounded-[14px]',
        className,
      )}
    >
      PLATA
    </span>
  )
}
