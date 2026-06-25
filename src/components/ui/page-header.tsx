import type { PageHeaderProps } from '@/types/common'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { ChevronRight, Home } from 'lucide-react'

export function PageHeader({ title, description, breadcrumbs, background = 'primary' }: PageHeaderProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden',
        background === 'primary' ? 'bg-primary' : 'bg-background-dark',
      )}
    >
      <div className="container-max py-16 md:py-20">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  '@context': 'https://schema.org',
                  '@type': 'BreadcrumbList',
                  itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pdhengineeringlimited.com/' },
                    ...breadcrumbs.map((crumb, i) => ({
                      '@type': 'ListItem',
                      position: i + 2,
                      name: crumb.label,
                      item: `https://pdhengineeringlimited.com${crumb.href}`,
                    })),
                  ],
                }),
              }}
            />
            <nav aria-label="Breadcrumb" className="mb-4 md:mb-6">
              <ol className="flex items-center gap-2 text-sm text-text-light/70">
                <li>
                  <Link href="/" className="hover:text-accent transition-colors" aria-label="Home">
                    <Home className="size-4" />
                  </Link>
                </li>
                {breadcrumbs.map((crumb, index) => (
                  <li key={crumb.href} className="flex items-center gap-2">
                    <ChevronRight className="size-3.5" />
                    {index === breadcrumbs.length - 1 ? (
                      <span className="text-text-light" aria-current="page">
                        {crumb.label}
                      </span>
                    ) : (
                      <Link href={crumb.href} className="hover:text-accent transition-colors">
                        {crumb.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </>
        )}

        <h1 className="text-display-l md:text-display-xl text-white">{title}</h1>

        {description && (
          <p className="mt-4 max-w-2xl text-body-large text-text-light/80">{description}</p>
        )}
      </div>

      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 50%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>
    </div>
  )
}
