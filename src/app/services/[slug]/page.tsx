import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { servicePages, getServiceBySlug } from '@/data/service-pages'
import { ServiceHero } from '@/components/services/service-hero'
import { ServiceFeatures } from '@/components/services/service-features'
import { ServiceBenefits } from '@/components/services/service-benefits'
import { ServiceProcess } from '@/components/services/service-process'
import { ServiceTechnologies } from '@/components/services/service-technologies'
import { ServiceFAQ } from '@/components/services/service-faq'
import { ServiceCTA } from '@/components/services/service-cta'
import { RelatedServices } from '@/components/services/related-services'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return servicePages.map((service) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) return {}

  return {
    title: service.title,
    description: service.shortDescription,
    openGraph: {
      title: `${service.title} | PDH Engineering Limited`,
      description: service.shortDescription,
    },
    twitter: {
      title: `${service.title} | PDH Engineering Limited`,
      description: service.shortDescription,
    },
  }
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) notFound()

  return (
    <>
      <ServiceHero service={service} />
      <ServiceFeatures service={service} />
      <ServiceBenefits service={service} />
      <ServiceProcess service={service} />
      <ServiceTechnologies service={service} />
      <ServiceFAQ service={service} />
      <ServiceCTA service={service} />
      <RelatedServices service={service} />
    </>
  )
}
