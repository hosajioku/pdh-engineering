import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { ProductCard } from '@/components/products/product-card'
import { getRelatedProducts } from '@/data/products'
import type { Product } from '@/types/products'

export function RelatedProducts({ product }: { product: Product }) {
  const related = getRelatedProducts(product.relatedSlugs)

  if (related.length === 0) return null

  return (
    <Section id="related" background="alt">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            Explore More
          </p>
          <h2 className="text-h1 md:text-display-l">Related Products</h2>
          <p className="mt-4 text-body-large text-text-secondary max-w-2xl mx-auto">
            You might also be interested in these products.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </Container>
    </Section>
  )
}
