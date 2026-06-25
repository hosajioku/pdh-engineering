import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import type { ServicePageData } from '@/data/service-pages'

export function ServiceProcess({ service }: { service: ServicePageData }) {
  return (
    <Section id="process">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            How We Deliver
          </p>
          <h2 className="text-h1 md:text-display-l">Our Process</h2>
          <p className="mt-4 text-body-large text-text-secondary max-w-2xl mx-auto">
            A structured, transparent approach from consultation to completion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {service.process.map((step) => (
            <div key={step.step} className="relative flex flex-col items-center text-center">
              <div className="relative mb-5">
                <div className="flex size-16 items-center justify-center rounded-full bg-primary text-white">
                  <span className="text-h3 font-bold">{step.step}</span>
                </div>
              </div>
              <h3 className="text-h4 mb-2">{step.title}</h3>
              <p className="text-body text-text-secondary">{step.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
