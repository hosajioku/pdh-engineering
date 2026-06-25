import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Sun } from 'lucide-react'
import { PageHeader } from '@/components/ui/page-header'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { SolarCalculator } from '@/components/calculators/solar-calculator'

export const metadata: Metadata = {
  title: 'Solar Calculator',
  description: 'Estimate your solar energy system size, panel requirements, and potential savings with our free solar calculator.',
}

export default function SolarCalculatorPage() {
  return (
    <>
      <PageHeader
        title="Solar Calculator"
        description="Estimate the size of solar system you need and how much you could save."
        breadcrumbs={[{ label: 'Calculators', href: '/calculators' }, { label: 'Solar', href: '/calculators/solar' }]}
      />

      <Section>
        <Container narrow>
          <div className="flex items-center gap-3 mb-6">
            <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Sun className="size-6" />
            </div>
            <div>
              <h2 className="text-h3">Solar Energy Estimator</h2>
              <p className="text-body text-text-secondary">Adjust the sliders to estimate your system</p>
            </div>
          </div>

          <SolarCalculator />

          <div className="mt-10 p-6 rounded-xl border border-accent/20 bg-accent/5">
            <h3 className="text-h4 mb-2">Need a Professional Assessment?</h3>
            <p className="text-body text-text-secondary mb-4">
              This calculator provides a rough estimate only. For an accurate design and quotation, request a free site inspection.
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
