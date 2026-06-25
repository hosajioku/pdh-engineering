import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import type { Product } from '@/types/products'

export function ProductSpecifications({ product }: { product: Product }) {
  return (
    <Section id="specifications" background="alt">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            Technical Details
          </p>
          <h2 className="text-h1 md:text-display-l">Specifications</h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="rounded-xl border border-border-light bg-white overflow-hidden">
            <table className="w-full">
              <tbody>
                {product.specifications.map((spec, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-background-alt'}>
                    <td className="px-6 py-3.5 text-body font-medium text-text-primary w-1/2">
                      {spec.label}
                    </td>
                    <td className="px-6 py-3.5 text-body text-text-secondary">
                      {spec.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </Section>
  )
}
