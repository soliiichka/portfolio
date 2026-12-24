import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  id: string
  children: ReactNode
  className?: string
}

export function SectionHeading({ id, children, className }: SectionHeadingProps) {
  return (
    <h2
      id={id}
      className={cn(
        'max-w-full text-balance text-center text-4xl font-medium uppercase leading-[0.95] tracking-[-0.04em] text-ink md:text-6xl',
        className,
      )}
    >
      <span aria-hidden="true">{'[ '}</span>
      {children}
      <span aria-hidden="true">{' ]'}</span>
    </h2>
  )
}
