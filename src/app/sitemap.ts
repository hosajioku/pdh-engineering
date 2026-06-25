import type { MetadataRoute } from 'next'
import {
  mainNavItems,
  footerServiceLinks,
  footerQuickLinks,
} from '@/data/navigation'

function collectAllPaths(): string[] {
  const paths = new Set<string>()

  const extract = (items: { href: string; children?: { href: string }[] }[]) => {
    for (const item of items) {
      paths.add(item.href)
      if (item.children) {
        for (const child of item.children) {
          paths.add(child.href)
        }
      }
    }
  }

  extract(mainNavItems)
  extract(footerServiceLinks)
  extract(footerQuickLinks)

  // Legal pages referenced in footer (not in nav data)
  paths.add('/privacy-policy')
  paths.add('/terms-of-use')
  paths.add('/cookie-policy')
  paths.add('/disclaimer')

  return Array.from(paths)
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://pdhengineeringlimited.com'
  const paths = collectAllPaths()

  return paths.map((path) => ({
    url: `${baseUrl}${path === '/' ? '' : path}`,
    lastModified: new Date(),
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1.0 : 0.7,
  }))
}
