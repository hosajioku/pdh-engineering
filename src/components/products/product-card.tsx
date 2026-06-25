import Link from 'next/link'
import { Package, ArrowRight } from 'lucide-react'
import type { Product } from '@/types/products'

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col rounded-xl border border-border-light bg-white overflow-hidden transition-all duration-200 hover:shadow-lg hover:border-primary/30"
    >
      <div className="h-44 bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center">
        <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center">
          <Package className="size-7 text-primary" />
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <span className="text-caption font-semibold text-primary uppercase tracking-wider">
            {product.category}
          </span>
          {product.featured && (
            <span className="shrink-0 rounded-full bg-accent/10 px-2 py-0.5 text-caption font-semibold text-accent-dark">
              Featured
            </span>
          )}
        </div>
        <h3 className="text-h4 mb-1 group-hover:text-primary transition-colors">{product.title}</h3>
        <p className="text-body text-text-secondary flex-1 mb-3 text-sm">
          {product.shortDescription}
        </p>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
          View Details <ArrowRight className="size-3.5" />
        </span>
      </div>
    </Link>
  )
}
