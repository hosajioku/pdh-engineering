import { ShieldCheck, FileCheck } from 'lucide-react'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { safetyQuality } from '@/data/about'

export function SafetyQuality() {
  return (
    <Section id="safety-quality" background="alt">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            Our Commitment
          </p>
          <h2 className="text-h1 md:text-display-l">
            Safety & Quality
          </h2>
          <p className="mt-4 text-body-large text-text-secondary max-w-2xl mx-auto">
            We hold ourselves to the highest standards of safety and quality in every project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-xl border border-border-light bg-white p-8 md:p-10">
            <div className="mb-5 flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <ShieldCheck className="size-6" />
            </div>
            <h3 className="text-h2 mb-4">Safety First</h3>
            <p className="text-body-large text-text-secondary leading-relaxed">
              {safetyQuality.commitment}
            </p>
          </div>

          <div className="rounded-xl border border-border-light bg-white p-8 md:p-10">
            <div className="mb-5 flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <FileCheck className="size-6" />
            </div>
            <h3 className="text-h2 mb-4">Quality Assurance</h3>
            <p className="text-body-large text-text-secondary leading-relaxed">
              {safetyQuality.quality}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  )
}
