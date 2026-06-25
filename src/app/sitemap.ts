import type { MetadataRoute } from 'next'
import { servicePages } from '@/data/service-pages'
import { projectPages } from '@/data/project-pages'
import { products } from '@/data/products'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://pdhengineeringlimited.com'

  const staticPages = [
    { url: baseUrl, changeFrequency: 'weekly' as const, priority: 1.0 },
    { url: `${baseUrl}/about`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/services`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/projects`, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/products`, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${baseUrl}/contact`, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/request-quote`, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/search`, changeFrequency: 'monthly' as const, priority: 0.3 },
    { url: `${baseUrl}/calculators`, changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: `${baseUrl}/calculators/solar`, changeFrequency: 'monthly' as const, priority: 0.5 },
    { url: `${baseUrl}/calculators/ups`, changeFrequency: 'monthly' as const, priority: 0.5 },
    { url: `${baseUrl}/calculators/battery-backup`, changeFrequency: 'monthly' as const, priority: 0.5 },
    { url: `${baseUrl}/calculators/electrical-load`, changeFrequency: 'monthly' as const, priority: 0.5 },
    { url: `${baseUrl}/privacy-policy`, changeFrequency: 'yearly' as const, priority: 0.2 },
    { url: `${baseUrl}/terms-of-use`, changeFrequency: 'yearly' as const, priority: 0.2 },
    { url: `${baseUrl}/cookie-policy`, changeFrequency: 'yearly' as const, priority: 0.2 },
    { url: `${baseUrl}/disclaimer`, changeFrequency: 'yearly' as const, priority: 0.2 },
  ]

  const servicePagesMap = servicePages.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const projectPagesMap = projectPages.map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const productPagesMap = products.map((p) => ({
    url: `${baseUrl}/products/${p.slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  return [
    ...staticPages,
    ...servicePagesMap,
    ...projectPagesMap,
    ...productPagesMap,
  ]
}
