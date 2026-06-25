import type { Metadata } from 'next'
import Link from 'next/link'
import { Sun, Zap, BatteryCharging, Gauge, ArrowRight } from 'lucide-react'
import { PageHeader } from '@/components/ui/page-header'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'

export const metadata: Metadata = {
  title: 'Calculators',
  description: 'Free engineering calculators — estimate solar system size, UPS capacity, battery backup, and electrical load for your project.',
  openGraph: {
    title: 'Calculators | PDH Engineering Limited',
    description: 'Free engineering calculators — estimate solar system size, UPS capacity, battery backup, and electrical load for your project.',
  },
  twitter: {
    title: 'Calculators | PDH Engineering Limited',
    description: 'Free engineering calculators — estimate solar system size, UPS capacity, battery backup, and electrical load for your project.',
  },
}

const calculators = [
  {
    title: 'Solar Calculator',
    description: 'Estimate the solar system size, panel count, and monthly savings for your home or business.',
    href: '/calculators/solar',
    icon: <Sun className="size-7" />,
  },
  {
    title: 'UPS Calculator',
    description: 'Find the right UPS VA rating and battery capacity for your critical equipment.',
    href: '/calculators/ups',
    icon: <Zap className="size-7" />,
  },
  {
    title: 'Battery Backup Calculator',
    description: 'Calculate the battery bank size and configuration for your backup power needs.',
    href: '/calculators/battery-backup',
    icon: <BatteryCharging className="size-7" />,
  },
  {
    title: 'Electrical Load Calculator',
    description: 'Add your appliances to calculate total connected load, daily consumption, and monthly kWh.',
    href: '/calculators/electrical-load',
    icon: <Gauge className="size-7" />,
  },
]

export default function CalculatorsPage() {
  return (
    <>
      <PageHeader
        title="Calculators"
        description="Free engineering calculators to help you estimate your power and energy requirements."
        breadcrumbs={[{ label: 'Calculators', href: '/calculators' }]}
      />

      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {calculators.map((calc) => (
              <Link
                key={calc.href}
                href={calc.href}
                className="group flex gap-5 rounded-xl border border-border-light bg-white p-6 hover:shadow-lg hover:border-primary/30 transition-all"
              >
                <div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-200">
                  {calc.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-h4 mb-1.5 group-hover:text-primary transition-colors">{calc.title}</h3>
                  <p className="text-body text-text-secondary">{calc.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                    Open Calculator <ArrowRight className="size-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  )
}
