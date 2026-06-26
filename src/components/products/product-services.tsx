import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { servicePages } from '@/data/service-pages'
import type { Product } from '@/types/products'

const serviceSlugs = new Set(servicePages.map((s) => s.slug))

export function ProductServices({ product }: { product: Product }) {
  return (
    <Section id="compatible-services">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            Compatible Services
          </p>
          <h2 className="text-h1 md:text-display-l">Related Services</h2>
          <p className="mt-4 text-body-large text-text-secondary max-w-2xl mx-auto">
            This product can be supplied and installed as part of these PDH Engineering services.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {product.compatibleServices.map((service, i) => {
            const slug = service.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
            if (!serviceSlugs.has(slug)) return null
            return (
              <Link
                key={i}
                href={`/services/${slug}`}
                className="inline-flex items-center gap-2 rounded-lg border border-border-medium bg-white px-5 py-2.5 text-body font-medium text-text-primary hover:border-primary/30 hover:bg-primary/5 transition-colors"
              >
                {service}
                <ArrowRight className="size-3.5" />
              </Link>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
