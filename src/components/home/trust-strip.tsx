import { Container } from '@/components/ui/container'
import { siteConfig } from '@/constants/site'

const partners = [
  { name: 'Schneider Electric', accent: true },
  { name: 'DRI Certified', accent: false },
  { name: 'ISO Standards', accent: false },
  { name: 'NAFDAC Compliant', accent: false },
]

export function TrustStrip() {
  return (
    <section className="border-y border-border-light bg-background-alt">
      <Container className="py-8 md:py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-caption font-semibold text-text-secondary uppercase tracking-wider shrink-0">
            Trusted by Industry Leaders
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {partners.map((partner) => (
              <span
                key={partner.name}
                className={`text-sm font-semibold ${
                  partner.accent
                    ? 'text-accent-dark'
                    : 'text-text-secondary/70'
                }`}
              >
                {partner.name}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-border-light grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-h3 text-primary">{siteConfig.experience}</p>
            <p className="text-caption text-text-secondary">Years of Experience</p>
          </div>
          <div>
            <p className="text-h3 text-primary">{siteConfig.projectsCompleted}+</p>
            <p className="text-caption text-text-secondary">Projects Completed</p>
          </div>
          <div>
            <p className="text-h3 text-primary">50+</p>
            <p className="text-caption text-text-secondary">Trusted Partners</p>
          </div>
          <div>
            <p className="text-h3 text-primary">98%</p>
            <p className="text-caption text-text-secondary">Client Satisfaction</p>
          </div>
        </div>
      </Container>
    </section>
  )
}
