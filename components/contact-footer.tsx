import { profile } from '@/lib/content'
import { CurlDoodle, HeartDoodle, SparkleDoodle, StarburstDoodle, StarSticker } from './doodles'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function ContactFooter() {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative w-full scroll-mt-28 overflow-x-hidden border-t border-line px-5 pb-10 pt-12 md:px-8 md:pb-14 md:pt-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
        <StarburstDoodle className="doodle-drift absolute left-[2.5%] top-5 w-12 rotate-[-10deg] [--drift-duration:9s] sm:w-14 md:left-[4%] md:top-10 md:w-20" />
        <SparkleDoodle className="doodle-drift absolute right-[3%] top-8 w-9 rotate-[10deg] [--drift-duration:7.5s] [--drift-delay:-2s] sm:w-12 md:right-[5%] md:top-14 md:w-16" />
        <CurlDoodle className="doodle-drift absolute left-[3%] top-28 hidden w-16 rotate-[-4deg] [--drift-duration:8.5s] [--drift-delay:-1.5s] sm:block md:left-[7%] md:top-36 md:w-20" />
        <HeartDoodle className="doodle-drift absolute right-[3%] top-20 hidden w-10 rotate-[8deg] [--drift-duration:7s] [--drift-delay:-3s] sm:block md:right-[8%] md:top-24 md:w-14" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <Reveal>
          <SectionHeading id="contact-heading">Контакты</SectionHeading>
        </Reveal>

        <Reveal delay={0.06} className="w-full">
          <div className="mt-8 flex flex-col items-center gap-4 md:mt-12 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-center md:gap-6">
            <div className="flex min-w-0 max-w-full items-center justify-center gap-2">
              <p className="flex max-w-full flex-wrap items-center justify-center gap-2 text-base font-medium tracking-[-0.01em] text-ink">
                <span className="min-w-0 break-words">@solichkadesign</span>
                <span className="text-sm font-normal text-fog">© 2026</span>
              </p>
            </div>

            <StarSticker
              href={`mailto:${profile.email}`}
              label="Пиши"
              ariaLabel={`Пиши на почту: ${profile.email}`}
              className="self-center"
            />

            <ul
              className="flex w-full min-w-0 flex-wrap items-center justify-center gap-2 md:w-auto md:justify-end md:gap-x-1 md:gap-y-1"
              aria-label="Контакты и ссылки"
            >
              {profile.footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="inline-flex items-center rounded-full border border-transparent px-3 py-1.5 text-sm text-ink transition-[background-color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-neon focus-visible:border-ink focus-visible:bg-neon"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </footer>
  )
}
