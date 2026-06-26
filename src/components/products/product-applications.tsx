import { Briefcase } from 'lucide-react'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import type { Product } from '@/types/products'

export function ProductApplications({ product }: { product: Product }) {
  return (
    <Section id="applications" background="alt">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            Where It&apos;s Used
          </p>
          <h2 className="text-h1 md:text-display-l">Applications & Use Cases</h2>
        </div>

        <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
          {product.applications.map((app, i) => (
            <div key={i} className="flex items-start gap-3 rounded-xl border border-border-light bg-white p-5">
              <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Briefcase className="size-4" />
              </div>
              <span className="text-body text-text-secondary">{app}</span>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
