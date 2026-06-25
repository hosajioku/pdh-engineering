import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { ServiceCard } from '@/components/services/service-card'
import { AboutCTA } from '@/components/about/about-cta'
import { servicePages } from '@/data/service-pages'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Comprehensive engineering services — electrical engineering, solar energy systems, CCTV, fire alarm, access control, smart home automation, industrial installations, and maintenance.',
  openGraph: {
    title: 'Services | PDH Engineering Limited',
    description:
      'Comprehensive engineering services — electrical engineering, solar energy systems, CCTV, fire alarm, access control, smart home automation, industrial installations, and maintenance.',
  },
  twitter: {
    title: 'Services | PDH Engineering Limited',
    description:
      'Comprehensive engineering services — electrical engineering, solar energy systems, CCTV, fire alarm, access control, smart home automation, industrial installations, and maintenance.',
  },
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Our Services"
        description="End-to-end engineering solutions across electrical, energy, security, and automation — delivered with expertise and integrity."
        breadcrumbs={[{ label: 'Services', href: '/services' }]}
      />

      <Section>
        <Container>
          <div className="text-center mb-12">
            <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
              What We Deliver
            </p>
            <h2 className="text-h1 md:text-display-l">
              Comprehensive Engineering Services
            </h2>
            <p className="mt-4 text-body-large text-text-secondary max-w-2xl mx-auto">
              From power and energy to security and automation, explore our full range
              of engineering services.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {servicePages.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </Section>

      <AboutCTA />
    </>
  )
}
