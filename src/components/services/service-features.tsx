import { CheckCircle2 } from 'lucide-react'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import type { ServicePageData } from '@/data/service-pages'

export function ServiceFeatures({ service }: { service: ServicePageData }) {
  return (
    <Section id="features">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            What We Offer
          </p>
          <h2 className="text-h1 md:text-display-l">Key Features</h2>
          <p className="mt-4 text-body-large text-text-secondary max-w-2xl mx-auto">
            {service.overview}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {service.features.map((feature, i) => (
            <div
              key={i}
              className="flex gap-4 rounded-xl border border-border-light bg-white p-6"
            >
              <div className="mt-0.5 shrink-0 text-primary">
                <CheckCircle2 className="size-5" />
              </div>
              <div>
                <h3 className="text-h4 mb-1.5">{feature.title}</h3>
                <p className="text-body text-text-secondary">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
