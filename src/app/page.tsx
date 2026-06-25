import dynamic from 'next/dynamic'
import { Hero } from '@/components/home/hero'
import { TrustStrip } from '@/components/home/trust-strip'
import { ServicesOverview } from '@/components/home/services-overview'
import { WhyChoose } from '@/components/home/why-choose'
import { FeaturedProjects } from '@/components/home/featured-projects'
import { ProductsHighlight } from '@/components/home/products-highlight'
import { Process } from '@/components/home/process'
import { Testimonials } from '@/components/home/testimonials'
import { CTA } from '@/components/home/cta'

const Newsletter = dynamic(() => import('@/components/home/newsletter').then((m) => m.Newsletter), {
  loading: () => <div className="h-64" />,
})

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ServicesOverview />
      <WhyChoose />
      <FeaturedProjects />
      <ProductsHighlight />
      <Process />
      <Testimonials />
      <CTA />
      <Newsletter />
    </>
  )
}
