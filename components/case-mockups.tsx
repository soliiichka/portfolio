import { Check } from 'lucide-react'
import type { JSX, ReactNode } from 'react'
import type { CaseChallengeVisual } from '@/lib/content'
import { cn } from '@/lib/utils'

function Bar({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn('block rounded-full bg-line', className)} />
}

function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'relative w-[150px] shrink-0 overflow-hidden rounded-[28px] border-[5px] border-ink bg-surface shadow-[0_26px_50px_-28px_rgba(17,17,17,0.5)] sm:w-[160px] md:w-[168px] lg:w-[196px]',
        className,
      )}
    >
      <div className="flex items-center justify-between px-4 pb-2 pt-2.5 text-[8px] font-semibold tabular-nums text-ink">
        <span>9:41</span>
        <span aria-hidden="true" className="flex items-center gap-1">
          <span className="h-1.5 w-3.5 rounded-[2px] border border-ink/60" />
          <span className="size-1.5 rounded-full bg-ink/60" />
        </span>
      </div>
      <div className="px-3 pb-3">{children}</div>
    </div>
  )
}

function PlataRadar() {
  const rows = [
    { name: 'Streaming service', price: '$14.99', repeat: true },
    { name: 'Кофейня', price: '$4.80', repeat: false },
    { name: 'Cloud storage', price: '$9.99', repeat: true },
    { name: 'Такси', price: '$7.20', repeat: false },
    { name: 'Software sub', price: '$12.00', repeat: true },
  ]

  return (
    <div className="flex min-h-[300px] flex-wrap content-center items-center justify-center gap-3 gap-y-5 py-5 sm:gap-5 md:min-h-[400px]">
      <PhoneFrame className="-rotate-2">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold tracking-[-0.01em] text-ink">Операции</p>
          <span className="rounded-full bg-panel px-2 py-0.5 text-[8px] text-fog">Октябрь</span>
        </div>
        <div className="mt-2.5 flex items-center gap-1.5 rounded-full bg-panel px-2.5 py-1.5">
          <span aria-hidden="true" className="size-2.5 rounded-full border border-fog/50" />
          <Bar className="h-1.5 w-16" />
        </div>

        <div className="mt-2.5 flex flex-col gap-1.5">
          {rows.map((row) => (
            <div
              key={row.name}
              className={cn(
                'flex items-center justify-between gap-2 rounded-lg border px-2 py-1.5',
                row.repeat ? 'border-ink/10 bg-accent-lime/30' : 'border-line bg-surface',
              )}
            >
              <span className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className={cn('size-4 rounded-md', row.repeat ? 'bg-accent-lime' : 'bg-panel')}
                />
                <span className="flex flex-col gap-1">
                  <span className="text-[8px] font-medium leading-none text-ink">{row.name}</span>
                  {row.repeat ? (
                    <span className="text-[7px] font-semibold uppercase tracking-[0.08em] text-fog">каждый месяц</span>
                  ) : (
                    <Bar className="h-1 w-8" />
                  )}
                </span>
              </span>
              <span className="text-[8px] font-semibold tabular-nums text-ink">{row.price}</span>
            </div>
          ))}
        </div>
      </PhoneFrame>

      <div className="flex w-[156px] shrink-0 flex-col gap-3 sm:w-[186px]">
        <div className="rounded-2xl border border-line bg-surface p-4 shadow-[0_26px_50px_-32px_rgba(17,17,17,0.45)]">
          <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-fog">Подписки</p>
          <p className="mt-1.5 text-[26px] font-medium leading-none tracking-[-0.04em] text-ink">6</p>
          <p className="mt-1.5 text-[10px] text-fog">−$42.98 в месяц</p>

          <div className="mt-3.5 flex flex-col gap-2 border-t border-line pt-3">
            {[
              { name: 'Streaming', price: '$14.99' },
              { name: 'Cloud', price: '$9.99' },
              { name: 'Software', price: '$12.00' },
            ].map((item) => (
              <div key={item.name} className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2">
                  <span aria-hidden="true" className="size-5 rounded-md bg-panel" />
                  <span className="text-[9px] font-medium text-ink">{item.name}</span>
                </span>
                <span className="text-[9px] font-semibold tabular-nums text-ink">{item.price}</span>
              </div>
            ))}
          </div>

          <span className="mt-3.5 flex h-8 items-center justify-center rounded-full bg-ink text-[9px] font-semibold text-paper">
            Смотреть все
          </span>
        </div>

        <span className="ml-auto rotate-2 rounded-full bg-accent-lime px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-ink shadow-[0_16px_30px_-18px_rgba(17,17,17,0.5)]">
          ×3 быстрее
        </span>
      </div>
    </div>
  )
}

function PlataCancel() {
  return (
    <div className="flex min-h-[300px] flex-wrap content-center items-center justify-center gap-3 gap-y-5 py-5 sm:gap-5 md:min-h-[400px]">
      <PhoneFrame>
        <p className="text-[11px] font-semibold tracking-[-0.01em] text-ink">Отменить подписку?</p>
        <p className="mt-1 text-[8px] leading-snug text-fog">Cloud storage · $9.99 в месяц</p>

        <div className="mt-3 flex items-center gap-1.5">
          <span className="h-1 flex-1 rounded-full bg-ink" />
          <span className="h-1 flex-1 rounded-full bg-line" />
          <span className="text-[7px] font-medium tabular-nums text-fog">1 из 2</span>
        </div>

        <div className="mt-3 flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2 rounded-lg border border-ink bg-panel/60 px-2 py-2">
            <span className="text-[8px] font-medium leading-snug text-ink">Больше не пользуюсь</span>
            <span aria-hidden="true" className="flex size-3.5 items-center justify-center rounded-full bg-ink">
              <Check className="size-2.5 text-paper" strokeWidth={3} />
            </span>
          </div>
          <div className="rounded-lg border border-line px-2 py-2">
            <span className="text-[8px] font-medium leading-snug text-fog">Слишком дорого</span>
          </div>
          <div className="rounded-lg border border-line px-2 py-2">
            <span className="text-[8px] font-medium leading-snug text-fog">Нашёл другой сервис</span>
          </div>
        </div>

        <span className="mt-3 flex h-8 items-center justify-center rounded-full bg-ink text-[9px] font-semibold text-paper">
          Продолжить
        </span>
        <p className="mt-2 text-center text-[7px] leading-snug text-fog">Карта останется активной</p>
      </PhoneFrame>

      <div className="hidden flex-col items-center gap-3 sm:flex">
        <PhoneFrame className="rotate-2">
          <div className="flex flex-col items-center pt-4 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-accent-lime">
              <Check aria-hidden="true" className="size-6 text-ink" strokeWidth={2.4} />
            </span>
            <p className="mt-3 text-[11px] font-semibold tracking-[-0.01em] text-ink">Подписка отменена</p>
            <p className="mt-1.5 text-[8px] leading-snug text-fog">
              Списание $9.99 больше не повторится. Карта продолжает работать.
            </p>
            <div className="mt-3 w-full rounded-lg bg-panel px-2.5 py-2 text-left">
              <p className="text-[7px] font-semibold uppercase tracking-[0.1em] text-fog">Следующее списание</p>
              <p className="mt-0.5 text-[8px] font-medium text-ink">Не запланировано</p>
            </div>
            <span className="mt-3 flex h-8 w-full items-center justify-center rounded-full bg-ink text-[9px] font-semibold text-paper">
              Готово
            </span>
          </div>
        </PhoneFrame>
        <span className="rounded-full bg-accent-lime px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-ink shadow-[0_16px_30px_-18px_rgba(17,17,17,0.5)]">
          2 касания
        </span>
      </div>
    </div>
  )
}

const visuals: Record<CaseChallengeVisual, () => JSX.Element> = {
  'plata-radar': PlataRadar,
  'plata-cancel': PlataCancel,
}

export function ChallengeVisual({
  variant,
  wide = false,
}: {
  variant: CaseChallengeVisual
  wide?: boolean
}) {
  const Visual = visuals[variant]
  return (
    <div
      aria-hidden="true"
      className={cn('select-none', wide && 'md:[zoom:1.25] lg:[zoom:1.4]')}
    >
      <Visual />
    </div>
  )
}
