import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import type { ServicePageData } from '@/data/service-pages'

export function ServiceTechnologies({ service }: { service: ServicePageData }) {
  return (
    <Section id="technologies" background="alt">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            What We Use
          </p>
          <h2 className="text-h1 md:text-display-l">Technologies & Equipment</h2>
          <p className="mt-4 text-body-large text-text-secondary max-w-2xl mx-auto">
            We work with proven technologies and trusted brands to deliver reliable results.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {service.technologies.map((tech, i) => (
            <span
              key={i}
              className="rounded-lg border border-border-medium bg-white px-5 py-2.5 text-body font-medium text-text-primary hover:border-primary/30 hover:bg-primary/5 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </Container>
    </Section>
  )
}
