import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import type { Product } from '@/types/products'

export function ProductOverview({ product }: { product: Product }) {
  return (
    <Section id="overview">
      <Container>
        <div className="max-w-3xl mx-auto">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            Product Overview
          </p>
          <h2 className="text-h1 md:text-display-l mb-6">About This Product</h2>
          <p className="text-body-large text-text-secondary leading-relaxed">
            {product.fullDescription}
          </p>
        </div>
      </Container>
    </Section>
  )
}
