import Link from 'next/link'
import {
  Sun,
  BatteryCharging,
  Zap,
  Server,
  Cable,
  Award,
  Flame,
  Thermometer,
  Wrench,
  BarChart3,
  ArrowRight,
} from 'lucide-react'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { servicesHighlights } from '@/data/services'
import type { ServiceItem } from '@/types/services'

const iconMap: Record<string, React.ReactNode> = {
  Sun: <Sun className="size-6" />,
  BatteryCharging: <BatteryCharging className="size-6" />,
  Zap: <Zap className="size-6" />,
  Server: <Server className="size-6" />,
  Cable: <Cable className="size-6" />,
  Award: <Award className="size-6" />,
  Flame: <Flame className="size-6" />,
  Thermometer: <Thermometer className="size-6" />,
  Wrench: <Wrench className="size-6" />,
  BarChart3: <BarChart3 className="size-6" />,
}

function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <Link
      href={service.href}
      className={`group relative flex flex-col rounded-xl border p-6 transition-all duration-200 hover:shadow-lg ${
        service.highlighted
          ? 'border-accent/40 bg-accent/5 hover:border-accent'
          : 'border-border-light bg-white hover:border-primary/30'
      }`}
    >
      <div
        className={`mb-4 flex size-12 items-center justify-center rounded-lg ${
          service.highlighted
            ? 'bg-accent/10 text-accent-dark'
            : 'bg-primary/10 text-primary'
        }`}
      >
        {iconMap[service.icon] || <Zap className="size-6" />}
      </div>

      <h3 className="text-h4 mb-2">{service.title}</h3>
      <p className="text-body text-text-secondary flex-1">{service.description}</p>

      {service.highlighted && (
        <span className="absolute top-4 right-4 rounded-full bg-accent/10 px-2.5 py-0.5 text-caption font-semibold text-accent-dark">
          Featured
        </span>
      )}

      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
        Learn More <ArrowRight className="size-3.5" />
      </span>
    </Link>
  )
}

export function ServicesOverview() {
  return (
    <Section id="services" background="alt">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            What We Do
          </p>
          <h2 className="text-h1 md:text-display-l">
            Comprehensive Engineering Services
          </h2>
          <p className="mt-4 text-body-large text-text-secondary max-w-2xl mx-auto">
            From solar energy to critical power infrastructure, we deliver end-to-end
            engineering solutions tailored to your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesHighlights.map((service) => (
            <ServiceCard key={service.href} service={service} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button variant="secondary" size="lg" asChild>
            <Link href="/services">
              View All Services <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </Container>
    </Section>
  )
}
