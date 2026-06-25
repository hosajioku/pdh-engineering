import Link from 'next/link'
import {
  Package,
  Cable,
  BatteryCharging,
  Zap,
  ArrowRight,
} from 'lucide-react'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'

const productCategories = [
  {
    title: 'Solar Panels & Accessories',
    description: 'High-efficiency monocrystalline and polycrystalline solar panels from leading global manufacturers.',
    href: '/products/solar-panels',
    icon: <Package className="size-6" />,
  },
  {
    title: 'Inverters & Batteries',
    description: 'Premium inverters, lithium-ion and tubular batteries for reliable off-grid and hybrid power systems.',
    href: '/products/inverters-batteries',
    icon: <BatteryCharging className="size-6" />,
  },
  {
    title: 'UPS Systems',
    description: 'Online, line-interactive, and modular UPS systems for mission-critical applications of all scales.',
    href: '/products/ups-systems',
    icon: <Zap className="size-6" />,
  },
  {
    title: 'Switchgear & Distribution',
    description: 'LV and MV switchgear, distribution boards, MCCs, and control panels from Schneider Electric.',
    href: '/products/switchgear',
    icon: <Cable className="size-6" />,
  },
]

export function ProductsHighlight() {
  return (
    <Section id="products">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            Our Products
          </p>
          <h2 className="text-h1 md:text-display-l">
            Quality Products You Can Trust
          </h2>
          <p className="mt-4 text-body-large text-text-secondary max-w-2xl mx-auto">
            As an authorized Schneider Electric distributor, we supply only genuine,
            certified products backed by manufacturer warranties.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {productCategories.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className="group flex flex-col items-center text-center rounded-xl border border-border-light bg-white p-8 transition-all duration-200 hover:shadow-lg hover:border-primary/30"
            >
              <div className="mb-5 flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-200">
                {cat.icon}
              </div>
              <h3 className="text-h4 mb-2">{cat.title}</h3>
              <p className="text-body text-text-secondary mb-4 flex-1">{cat.description}</p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                Browse Products <ArrowRight className="size-3.5" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button variant="primary" size="lg" asChild>
            <Link href="/products">
              View All Products <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </Container>
    </Section>
  )
}
