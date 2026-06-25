import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { ProductCard } from '@/components/products/product-card'
import { ProductCTA } from '@/components/products/product-cta'
import { products, productCategories } from '@/data/products'

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Browse our product catalog — solar panels, inverters, UPS systems, batteries, CCTV equipment, fire alarm devices, access control, and electrical components.',
  openGraph: {
    title: 'Products | PDH Engineering Limited',
    description:
      'Browse our product catalog — solar panels, inverters, UPS systems, batteries, CCTV equipment, fire alarm devices, access control, and electrical components.',
  },
  twitter: {
    title: 'Products | PDH Engineering Limited',
    description:
      'Browse our product catalog — solar panels, inverters, UPS systems, batteries, CCTV equipment, fire alarm devices, access control, and electrical components.',
  },
}

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Products"
        description="Explore our catalog of quality engineering products — from solar panels and inverters to CCTV and fire alarm equipment."
        breadcrumbs={[{ label: 'Products', href: '/products' }]}
      />

      {productCategories.length > 0 && (
        <Section>
          <Container>
            <div className="flex flex-wrap justify-center gap-3">
              {productCategories.map((cat) => (
                <span
                  key={cat.slug}
                  className="rounded-lg border border-border-medium bg-white px-4 py-2 text-caption font-medium text-text-secondary"
                >
                  {cat.name} ({cat.count})
                </span>
              ))}
            </div>
          </Container>
        </Section>
      )}

      <Section background="alt">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </Container>
      </Section>

      <ProductCTA />
    </>
  )
}
