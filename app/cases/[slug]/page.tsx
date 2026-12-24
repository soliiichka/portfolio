import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CaseArticle } from '@/components/case-article'
import { caseStudies, profile } from '@/lib/content'

type CasePageProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.id }))
}

export async function generateMetadata({ params }: CasePageProps): Promise<Metadata> {
  const { slug } = await params
  const study = caseStudies.find((item) => item.id === slug)

  if (!study) return {}

  const title = `${study.brand} — кейс ${profile.name}`
  return {
    title,
    description: study.context,
    openGraph: {
      title,
      description: study.context,
      type: 'article',
      locale: 'ru_RU',
      images: [{ url: study.image, alt: study.imageAlt }],
    },
  }
}

export default async function CasePage({ params }: CasePageProps) {
  const { slug } = await params
  const index = caseStudies.findIndex((item) => item.id === slug)

  if (index === -1) notFound()

  return <CaseArticle study={caseStudies[index]} next={caseStudies[index + 1] ?? null} />
}
