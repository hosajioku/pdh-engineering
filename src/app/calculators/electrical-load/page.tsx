import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Gauge } from 'lucide-react'
import { PageHeader } from '@/components/ui/page-header'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { LoadCalculator } from '@/components/calculators/load-calculator'

export const metadata: Metadata = {
  title: 'Electrical Load Calculator',
  description: 'Calculate your total electrical load, daily energy consumption, and monthly kWh estimate with our free load calculator.',
}

export default function LoadCalculatorPage() {
  return (
    <>
      <PageHeader
        title="Electrical Load Calculator"
        description="Add your appliances to estimate total load, daily consumption, and monthly energy usage."
        breadcrumbs={[{ label: 'Calculators', href: '/calculators' }, { label: 'Electrical Load', href: '/calculators/electrical-load' }]}
      />

      <Section>
        <Container narrow>
          <div className="flex items-center gap-3 mb-6">
            <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Gauge className="size-6" />
            </div>
            <div>
              <h2 className="text-h3">Electrical Load Estimator</h2>
              <p className="text-body text-text-secondary">Add your appliances to calculate your total electrical load</p>
            </div>
          </div>

          <LoadCalculator />

          <div className="mt-10 p-6 rounded-xl border border-accent/20 bg-accent/5">
            <h3 className="text-h4 mb-2">Need a Professional Assessment?</h3>
            <p className="text-body text-text-secondary mb-4">
              This calculator provides a rough estimate only. For an accurate load analysis and system design, request a free site inspection.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild>
                <Link href="/request-quote">
                  Request a Free Quote
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button variant="secondary" asChild>
                <Link href="/contact">
                  Book Site Inspection
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
