import { Package } from 'lucide-react'
import type { Product } from '@/types/products'

export function ProductHero({ product }: { product: Product }) {
  return (
    <section className="relative overflow-hidden bg-primary">
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 40%, rgba(255,255,255,0.15) 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="container-max py-16 md:py-24">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-sm text-text-light/70">
            <li><a href="/" className="hover:text-accent transition-colors">Home</a></li>
            <li><span className="mx-1">/</span></li>
            <li><a href="/products" className="hover:text-accent transition-colors">Products</a></li>
            <li><span className="mx-1">/</span></li>
            <li><a href={`/products?category=${product.categorySlug}`} className="hover:text-accent transition-colors">{product.category}</a></li>
            <li><span className="mx-1">/</span></li>
            <li className="text-text-light" aria-current="page">{product.title}</li>
          </ol>
        </nav>

        <div className="flex items-start gap-6">
          <div className="hidden md:flex size-20 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white">
            <Package className="size-10" />
          </div>
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="rounded-full bg-accent/15 text-accent px-3 py-1 text-caption font-semibold">
                {product.category}
              </span>
              <span className="text-caption text-text-light/50">
                SKU: {product.sku}
              </span>
            </div>
            <h1 className="text-display-l md:text-display-xl text-white">
              {product.title}
            </h1>
            <p className="mt-4 text-body-large text-text-light/80 leading-relaxed">
              {product.shortDescription}
            </p>
            <p className="mt-3 text-sm text-text-light/50">
              Brand: <span className="text-text-light font-medium">{product.brand}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
