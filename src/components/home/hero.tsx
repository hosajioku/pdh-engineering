import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { siteConfig } from '@/constants/site'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary">
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 40%, rgba(255,255,255,0.15) 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }}
        />
        <div
          className="absolute top-[-20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-accent/20 blur-[120px]"
        />
        <div
          className="absolute bottom-[-20%] left-[-10%] w-[350px] h-[350px] rounded-full bg-secondary/20 blur-[100px]"
        />
      </div>

      <Container className="relative py-20 md:py-32">
        <div className="max-w-3xl">
          <p className="inline-block px-4 py-1.5 rounded-full bg-accent/15 text-accent text-caption font-semibold mb-6">
            {siteConfig.tagline}
          </p>

          <h1 className="text-display-l md:text-display-xl text-white leading-tight">
            Engineering Reliable Power, Energy & Critical{' '}
            <span className="text-accent">Infrastructure</span> Solutions
          </h1>

          <p className="mt-6 text-body-large text-text-light/80 max-w-2xl leading-relaxed">
            PDH Engineering delivers end-to-end solar energy, UPS systems, electrical contracting,
            and data centre infrastructure across Nigeria. 500+ projects delivered since 2012.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
            <Button size="lg" asChild>
              <Link href="/request-quote">
                Get a Free Consultation
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button variant="whatsapp" size="lg" asChild>
              <a
                href={`https://wa.me/2348032114496`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="size-4" />
                Chat on WhatsApp
              </a>
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-white/10 pt-8">
            <div>
              <p className="text-stat text-accent">{siteConfig.experience}</p>
              <p className="text-caption text-text-light/60">of Excellence</p>
            </div>
            <div>
              <p className="text-stat text-accent">{siteConfig.projectsCompleted}+</p>
              <p className="text-caption text-text-light/60">Projects Delivered</p>
            </div>
            <div>
              <p className="text-stat text-accent">50+</p>
              <p className="text-caption text-text-light/60">Partners & Brands</p>
            </div>
            <div>
              <p className="text-stat text-accent">98%</p>
              <p className="text-caption text-text-light/60">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
