import { AboutSection } from '@/components/about-section'
import { CasesSection } from '@/components/cases-section'
import { ContactFooter } from '@/components/contact-footer'
import { Hero } from '@/components/hero'
import { Playground } from '@/components/playground'
import { SiteNav } from '@/components/site-nav'
import { profile } from '@/lib/content'

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: 'Product Designer',
  email: `mailto:${profile.email}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Tbilisi',
    addressCountry: 'GE',
  },
  sameAs: profile.links.filter((link) => link.external).map((link) => link.href),
}

export default function Page() {
  return (
    <>
      <main className="relative mx-auto flex min-h-dvh w-full flex-col items-center text-center">
        <SiteNav />
        <Hero />
        <CasesSection />
        <Playground />
        <AboutSection />
        <ContactFooter />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
    </>
  )
}
