import { CheckCircle2 } from 'lucide-react'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import type { Product } from '@/types/products'

export function ProductFeatures({ product }: { product: Product }) {
  return (
    <Section id="features">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            What Makes It Stand Out
          </p>
          <h2 className="text-h1 md:text-display-l">Key Features</h2>
        </div>

        <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {product.features.map((feature, i) => (
            <div key={i} className="flex items-start gap-3 rounded-xl border border-border-light bg-white p-5">
              <CheckCircle2 className="size-5 mt-0.5 shrink-0 text-primary" />
              <span className="text-body text-text-secondary">{feature}</span>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
