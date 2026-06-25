import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BatteryCharging } from 'lucide-react'
import { PageHeader } from '@/components/ui/page-header'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { BatteryCalculator } from '@/components/calculators/battery-calculator'

export const metadata: Metadata = {
  title: 'Battery Backup Calculator',
  description: 'Estimate the battery bank size you need for your backup power system with our free battery calculator.',
}

export default function BatteryCalculatorPage() {
  return (
    <>
      <PageHeader
        title="Battery Backup Calculator"
        description="Estimate the battery capacity and configuration for your backup power needs."
        breadcrumbs={[{ label: 'Calculators', href: '/calculators' }, { label: 'Battery Backup', href: '/calculators/battery-backup' }]}
      />

      <Section>
        <Container narrow>
          <div className="flex items-center gap-3 mb-6">
            <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <BatteryCharging className="size-6" />
            </div>
            <div>
              <h2 className="text-h3">Battery Bank Estimator</h2>
              <p className="text-body text-text-secondary">Adjust the inputs to estimate your battery requirements</p>
            </div>
          </div>

          <BatteryCalculator />

          <div className="mt-10 p-6 rounded-xl border border-accent/20 bg-accent/5">
            <h3 className="text-h4 mb-2">Need a Professional Assessment?</h3>
            <p className="text-body text-text-secondary mb-4">
              This calculator provides a rough estimate only. For an accurate battery bank design and quotation, request a free site inspection.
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
