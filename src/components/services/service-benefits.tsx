import { TrendingUp } from 'lucide-react'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import type { ServicePageData } from '@/data/service-pages'

export function ServiceBenefits({ service }: { service: ServicePageData }) {
  return (
    <Section id="benefits" background="alt">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            Why Choose Us
          </p>
          <h2 className="text-h1 md:text-display-l">Benefits</h2>
          <p className="mt-4 text-body-large text-text-secondary max-w-2xl mx-auto">
            What you gain when you partner with PDH Engineering for {service.title.toLowerCase()}.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {service.benefits.map((benefit, i) => (
            <div
              key={i}
              className="flex gap-4 rounded-xl border border-border-light bg-white p-6"
            >
              <div className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <TrendingUp className="size-5" />
              </div>
              <div>
                <h3 className="text-h4 mb-1.5">{benefit.title}</h3>
                <p className="text-body text-text-secondary">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
