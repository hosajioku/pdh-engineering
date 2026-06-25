import Link from 'next/link'
import { Search, ArrowRight } from 'lucide-react'
import { searchAll } from '@/lib/search'

export function SearchResults({ query }: { query: string }) {
  const results = searchAll(query)

  if (!query.trim()) {
    return null
  }

  if (results.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-background-alt">
          <Search className="size-8 text-text-secondary" />
        </div>
        <h2 className="text-h3 mb-2">No Results Found</h2>
        <p className="text-body text-text-secondary max-w-md mx-auto">
          We couldn&apos;t find any results for &ldquo;{query}&rdquo;. Try searching with different keywords or browse our services and projects.
        </p>
      </div>
    )
  }

  const grouped = results.reduce(
    (acc, r) => {
      if (!acc[r.category]) acc[r.category] = []
      acc[r.category].push(r)
      return acc
    },
    {} as Record<string, typeof results>,
  )

  return (
    <div className="space-y-10">
      <p className="text-body text-text-secondary">
        Found <strong className="text-text-primary">{results.length}</strong> result{results.length !== 1 ? 's' : ''} for &ldquo;{query}&rdquo;
      </p>

      {Object.entries(grouped).map(([category, items]) => (
        <div key={category}>
          <h2 className="text-h3 mb-4">{category}</h2>
          <div className="space-y-3">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-xl border border-border-light bg-white p-5 hover:shadow-md hover:border-primary/30 transition-all group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-h4 mb-1 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-body text-text-secondary text-sm">{item.description}</p>
                  </div>
                  <ArrowRight className="size-5 shrink-0 text-primary mt-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
