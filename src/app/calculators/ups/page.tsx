import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Zap } from 'lucide-react'
import { PageHeader } from '@/components/ui/page-header'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { UPSCalculator } from '@/components/calculators/ups-calculator'

export const metadata: Metadata = {
  title: 'UPS Calculator',
  description: 'Estimate the UPS size and battery capacity you need for your critical equipment with our free UPS calculator.',
}

export default function UPSCalculatorPage() {
  return (
    <>
      <PageHeader
        title="UPS Calculator"
        description="Find the right UPS size and battery capacity for your equipment."
        breadcrumbs={[{ label: 'Calculators', href: '/calculators' }, { label: 'UPS', href: '/calculators/ups' }]}
      />

      <Section>
        <Container narrow>
          <div className="flex items-center gap-3 mb-6">
            <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Zap className="size-6" />
            </div>
            <div>
              <h2 className="text-h3">UPS Sizing Estimator</h2>
              <p className="text-body text-text-secondary">Adjust the sliders to estimate your UPS requirements</p>
            </div>
          </div>

          <UPSCalculator />

          <div className="mt-10 p-6 rounded-xl border border-accent/20 bg-accent/5">
            <h3 className="text-h4 mb-2">Need a Professional Assessment?</h3>
            <p className="text-body text-text-secondary mb-4">
              This calculator provides a rough estimate only. For an accurate UPS sizing and quotation, request a free consultation.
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
