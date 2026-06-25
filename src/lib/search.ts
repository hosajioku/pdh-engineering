import { servicePages } from '@/data/service-pages'
import { projectPages } from '@/data/project-pages'
import { products } from '@/data/products'
import { aboutWhyChoose, coreValues, companyOverview } from '@/data/about'

export interface SearchResult {
  title: string
  description: string
  href: string
  category: 'Services' | 'Projects' | 'Products' | 'About'
}

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, '')
}

function matches(query: string, text: string): boolean {
  return normalize(text).includes(normalize(query))
}

export function searchAll(query: string): SearchResult[] {
  if (!query.trim()) return []

  const results: SearchResult[] = []
  const q = query.trim()

  for (const service of servicePages) {
    if (matches(q, service.title) || matches(q, service.shortDescription) || matches(q, service.overview)) {
      results.push({
        title: service.title,
        description: service.shortDescription,
        href: `/services/${service.slug}`,
        category: 'Services',
      })
    }
  }

  for (const project of projectPages) {
    if (matches(q, project.title) || matches(q, project.summary) || matches(q, project.description)) {
      results.push({
        title: project.title,
        description: project.summary,
        href: `/projects/${project.slug}`,
        category: 'Projects',
      })
    }
  }

  for (const product of products) {
    if (matches(q, product.title) || matches(q, product.shortDescription) || matches(q, product.fullDescription)) {
      results.push({
        title: product.title,
        description: product.shortDescription,
        href: `/products/${product.slug}`,
        category: 'Products',
      })
    }
  }

  if (matches(q, companyOverview.description) || matches(q, companyOverview.story)) {
    results.push({
      title: 'About PDH Engineering',
      description: companyOverview.description.slice(0, 200) + '...',
      href: '/about',
      category: 'About',
    })
  }

  for (const value of coreValues) {
    if (matches(q, value.title) || matches(q, value.description)) {
      results.push({
        title: value.title,
        description: value.description,
        href: '/about#core-values',
        category: 'About',
      })
    }
  }

  for (const item of aboutWhyChoose) {
    if (matches(q, item.title) || matches(q, item.description)) {
      results.push({
        title: item.title,
        description: item.description,
        href: '/about#why-choose-us',
        category: 'About',
      })
    }
  }

  return results.slice(0, 20)
}
