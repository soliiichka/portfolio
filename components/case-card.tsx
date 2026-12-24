import Image from 'next/image'
import Link from 'next/link'
import type { CaseStudy } from '@/lib/content'

export function CaseCard({ item }: { item: CaseStudy }) {
  return (
    <Link
      href={`/cases/${item.id}`}
      aria-label={`Открыть кейс ${item.brand}`}
      className="group block cursor-pointer overflow-hidden rounded-[22px] border border-line bg-surface p-1.5 shadow-[0_32px_80px_-48px_rgba(17,17,17,0.45)] transition-colors duration-300 hover:border-ink/25 md:rounded-[32px] md:p-2.5"
    >
      <div className="grid md:grid-cols-[55fr_45fr]">
         <div className="overflow-hidden rounded-[17px] md:rounded-[24px]">
          <Image
            src={item.image}
            alt={item.imageAlt}
            width={1400}
            height={1000}
            unoptimized
            draggable={false}
            className="block h-auto w-full"
          />
        </div>
        <div className="flex flex-col items-start px-3 pb-4 pt-5 text-left md:px-7 md:pb-7 md:pt-6 lg:px-9 lg:pb-8 lg:pt-7">
          <h3 className="text-balance text-[clamp(1.65rem,5.2vw,2.25rem)] font-medium uppercase leading-[0.98] tracking-[-0.02em] text-ink md:text-[clamp(1.9rem,3.4vw,2.6rem)]">
            {item.title} {item.subtitle}
          </h3>
          <p className="mt-3 max-w-md text-pretty text-[15px] leading-relaxed text-fog md:mt-4">
            {item.description}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2 md:mt-auto md:pt-8" aria-label="Теги кейса">
            {item.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line px-3 py-1.5 text-xs leading-none text-fog"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Link>
  )
}
