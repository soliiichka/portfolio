'use client'

import { createRef, useRef, type ReactNode, type RefObject } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { caseStudies } from '@/lib/content'
import { CaseCard } from './case-card'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

type StackSlotProps = {
  index: number
  slotRef: RefObject<HTMLDivElement | null>
  nextRef?: RefObject<HTMLDivElement | null>
  children: ReactNode
}

function StackSlot({ index, slotRef, nextRef, children }: StackSlotProps) {
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: nextRef ?? slotRef,
    offset: ['start end', 'start 100px'],
  })
  const scale = useTransform(scrollYProgress, [0, 1], [1, nextRef && !reduceMotion ? 0.945 : 1])

  return (
    <div
      ref={slotRef}
      className="relative mb-3 last:mb-0 md:mb-6"
      style={{
        position: 'sticky',
        top: `calc(var(--stack-top) + ${index * 16}px)`,
        zIndex: index + 1,
      }}
    >
      <motion.div style={{ scale }} className="origin-top will-change-transform">
        {children}
      </motion.div>
    </div>
  )
}

export function CasesSection() {
  const slotRefs = useRef(caseStudies.map(() => createRef<HTMLDivElement>()))

  return (
    <section id="cases" aria-labelledby="cases-heading"       className="w-full scroll-mt-28 px-4 pt-10 md:px-6 md:pt-14">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <Reveal className="mb-6 md:mb-9">
          <SectionHeading id="cases-heading">Кейсы</SectionHeading>
        </Reveal>

        <div className="relative w-full pb-[6vh] md:pb-[18vh]">
          {caseStudies.map((study, index) => (
            <StackSlot
              key={study.id}
              index={index}
              slotRef={slotRefs.current[index]}
              nextRef={index < caseStudies.length - 1 ? slotRefs.current[index + 1] : undefined}
            >
              <CaseCard item={study} />
            </StackSlot>
          ))}
        </div>
      </div>
    </section>
  )
}
