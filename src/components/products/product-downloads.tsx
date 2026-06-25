import { Download } from 'lucide-react'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import type { Product } from '@/types/products'

export function ProductDownloads({ product }: { product: Product }) {
  if (product.downloads.length === 0) return null

  return (
    <Section id="downloads" background="alt">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            Resources
          </p>
          <h2 className="text-h1 md:text-display-l">Downloads</h2>
          <p className="mt-4 text-body-large text-text-secondary max-w-2xl mx-auto">
            Access product documentation, datasheets, and manuals.
          </p>
        </div>

        <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
          {product.downloads.map((dl, i) => (
            <div
              key={i}
              className="flex items-center gap-4 rounded-xl border border-border-light bg-white p-5 cursor-default"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Download className="size-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-text-primary truncate">{dl.title}</p>
                <p className="text-caption text-text-secondary truncate">{dl.description}</p>
                {dl.fileSize && (
                  <p className="text-caption text-text-secondary/60">{dl.fileSize}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
