import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import type { CaseChallenge, CaseMedia, CaseStepScheme, CaseStepScreen } from '@/lib/content'
import { cn } from '@/lib/utils'
import { ChallengeVisual } from './case-mockups'
import { Reveal } from './reveal'

const STEP_LABELS = ['Проблема', 'Решение', 'Результат'] as const

export function MediaBoard({ media }: { media: CaseMedia }) {
  return (
    <figure className="rounded-2xl bg-panel p-4 md:p-6">
      <div className="overflow-hidden rounded-xl">
        <Image
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          unoptimized
          draggable={false}
          className="h-auto w-full"
        />
      </div>
    </figure>
  )
}

function SchemeBoard({ caption, nodes }: CaseStepScheme) {
  return (
    <figure className="rounded-2xl bg-[#F4F4F5] p-5 sm:p-7">
      <figcaption className="text-[10px] font-semibold uppercase tracking-[0.16em] text-fog">
        {caption}
      </figcaption>
      <div aria-hidden="true" className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2">
        {nodes.map((node, index) => (
          <div key={node} className="flex items-center gap-2">
            {index > 0 ? (
              <ArrowRight aria-hidden="true" className="size-3.5 shrink-0 text-fog/70" strokeWidth={2} />
            ) : null}
            <span className="rounded-xl border border-ink/10 bg-surface px-3 py-1.5 text-xs font-medium leading-tight tracking-[-0.01em] text-ink shadow-[0_10px_24px_-20px_rgba(17,17,17,0.45)]">
              {node}
            </span>
          </div>
        ))}
      </div>
    </figure>
  )
}

function ScreensBoard({ screens }: { screens: CaseStepScreen[] }) {
  return (
    <div className="rounded-2xl bg-[#F4F4F5] p-4 sm:p-7">
      <div
        className={cn(
          'grid gap-3 sm:gap-4',
          screens.length === 2 ? 'grid-cols-2' : 'grid-cols-3',
        )}
      >
        {screens.map((screen) => (
          <figure key={screen.caption} className="flex min-w-0 flex-col gap-2.5">
            <figcaption className="text-[10px] font-semibold uppercase tracking-[0.14em] text-fog">
              {screen.caption}
            </figcaption>
            <div className="flex h-full flex-col rounded-[18px] border border-ink/10 bg-surface p-3 sm:rounded-[22px] sm:p-4">
              <div aria-hidden="true" className="flex items-center justify-between">
                <span className="h-1 w-5 rounded-full bg-line sm:h-1.5 sm:w-7" />
                <span className="size-1.5 rounded-full bg-line" />
              </div>
              <p className="mt-4 text-[12px] font-medium leading-tight tracking-[-0.015em] text-ink sm:text-sm">
                {screen.heading}
              </p>
              <p className="mt-1 text-[10px] leading-snug text-fog sm:text-[11px]">{screen.note}</p>
              <div aria-hidden="true" className="mt-3 flex flex-1 flex-col gap-1.5">
                <span className="h-1.5 w-full rounded-full bg-panel" />
                <span className="h-1.5 w-3/4 rounded-full bg-panel" />
                <span className="mt-3 block h-7 w-full rounded-full bg-ink/85 sm:h-8" />
              </div>
            </div>
          </figure>
        ))}
      </div>
    </div>
  )
}

export function CaseChallenges({ challenges }: { challenges: CaseChallenge[] }) {
  return (
    <section aria-labelledby="case-challenges" className="mx-auto max-w-6xl px-5 pb-6 md:px-8">
      <div className="border-t border-line pt-10 md:pt-14">
        <h2 id="case-challenges" className="text-[11px] font-medium uppercase tracking-[0.18em] text-fog">
          Челленджи
        </h2>

        <div className="mt-8 flex flex-col gap-16 md:mt-12 md:gap-24">
          {challenges.map((challenge, index) => {
            const steps = [challenge.problem, challenge.solution, challenge.result]

            return (
              <article
                key={challenge.title}
                className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-12 md:gap-x-10"
              >
                <Reveal className="md:col-span-4">
                  <p className="eyebrow">Челлендж {String(index + 1).padStart(2, '0')}</p>
                  <h3 className="mt-3 text-balance text-[clamp(1.6rem,2.8vw,2.25rem)] font-medium leading-[1.08] tracking-[-0.03em] text-ink">
                    {challenge.title}
                  </h3>
                </Reveal>

                <Reveal className="md:col-span-8" delay={0.08}>
                  <p className="max-w-2xl text-pretty text-lg leading-[1.5] text-fog md:text-[21px] md:leading-[1.45]">
                    {challenge.summary}
                  </p>
                </Reveal>

                {steps.map((step, stepIndex) => (
                  <div key={STEP_LABELS[stepIndex]} className="col-span-full border-t border-line pt-8 md:pt-10">
                    <div className="grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-12 md:gap-x-10">
                      <Reveal className="md:col-span-4">
                        <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-fog">
                          <span aria-hidden="true" className="size-1.5 rounded-[2px] bg-ink" />
                          {STEP_LABELS[stepIndex]}
                        </p>
                        <h4 className="mt-3 max-w-xs text-balance text-[clamp(1.25rem,1.8vw,1.6rem)] font-medium leading-[1.15] tracking-[-0.025em] text-ink">
                          {step.title}
                        </h4>
                        <p className="mt-3 max-w-xs text-pretty text-[15px] leading-relaxed text-fog">
                          {step.thesis}
                        </p>
                      </Reveal>

                      <Reveal className="flex flex-col gap-5 md:col-span-8" delay={0.08}>
                        <p className="max-w-2xl text-pretty text-base leading-relaxed text-ink md:text-[17px] md:leading-[1.6]">
                          {step.text}
                        </p>
                        {step.scheme ? <SchemeBoard {...step.scheme} /> : null}
                        {step.screens ? <ScreensBoard screens={step.screens} /> : null}
                        {step.media ? <MediaBoard media={step.media} /> : null}
                      </Reveal>
                    </div>
                  </div>
                ))}

                {challenge.visual ? (
                  <Reveal className="col-span-full">
                    <figure className="overflow-hidden rounded-2xl bg-[#F4F4F5] p-4 sm:p-6 md:p-8">
                      <figcaption className="text-[10px] font-semibold uppercase tracking-[0.16em] text-fog">
                        {challenge.showcaseCaption}
                      </figcaption>
                      <div className="mt-4 md:mt-6">
                        <ChallengeVisual variant={challenge.visual} wide />
                      </div>
                    </figure>
                  </Reveal>
                ) : null}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
