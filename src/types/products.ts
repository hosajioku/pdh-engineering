export interface ProductSpecification {
  label: string
  value: string
}

export interface ProductDownload {
  title: string
  description: string
  fileSize?: string
}

export interface ProductSEO {
  title: string
  description: string
}

export interface Product {
  id: string
  slug: string
  sku: string
  title: string
  shortDescription: string
  fullDescription: string
  category: string
  categorySlug: string
  brand: string
  specifications: ProductSpecification[]
  features: string[]
  applications: string[]
  compatibleServices: string[]
  downloads: ProductDownload[]
  gallery: number
  featured: boolean
  seo: ProductSEO
  relatedSlugs: string[]
}
