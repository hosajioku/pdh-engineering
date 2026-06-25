import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { products, getProductBySlug } from '@/data/products'
import { ProductHero } from '@/components/products/product-hero'
import { ProductOverview } from '@/components/products/product-overview'
import { ProductSpecifications } from '@/components/products/product-specifications'
import { ProductFeatures } from '@/components/products/product-features'
import { ProductApplications } from '@/components/products/product-applications'
import { ProductServices } from '@/components/products/product-services'
import { ProductDownloads } from '@/components/products/product-downloads'
import { ProductFAQ } from '@/components/products/product-faq'
import { ProductCTA } from '@/components/products/product-cta'
import { RelatedProducts } from '@/components/products/related-products'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) return {}

  return {
    title: product.seo.title,
    description: product.seo.description,
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) notFound()

  return (
    <>
      <ProductHero product={product} />
      <ProductOverview product={product} />
      <ProductSpecifications product={product} />
      <ProductFeatures product={product} />
      <ProductApplications product={product} />
      <ProductServices product={product} />
      <ProductDownloads product={product} />
      <ProductFAQ />
      <ProductCTA />
      <RelatedProducts product={product} />
    </>
  )
}
