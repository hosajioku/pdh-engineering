import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { companyOverview } from '@/data/about'

const stats = [
  { value: `${companyOverview.experience}+`, label: 'Years of Experience' },
  { value: `${companyOverview.projectsDelivered}+`, label: 'Projects Delivered' },
  { value: `${companyOverview.partners}+`, label: 'Partners & Brands' },
  { value: '98%', label: 'Client Satisfaction' },
]

export function CompanyOverview() {
  return (
    <Section id="overview">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
              Who We Are
            </p>
            <h2 className="text-h1 md:text-display-l mb-6">
              Engineering Excellence Since 2012
            </h2>
            <div className="space-y-4 text-body-large text-text-secondary">
              <p>{companyOverview.description}</p>
              <p>{companyOverview.story}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-border-light bg-background-alt p-6 text-center"
              >
                <p className="text-stat text-primary">{stat.value}</p>
                <p className="text-caption text-text-secondary mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}
