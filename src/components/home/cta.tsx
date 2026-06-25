import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { siteConfig } from '@/constants/site'

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-primary">
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div
          className="absolute top-[-30%] left-[-10%] w-[500px] h-[500px] rounded-full bg-accent/20 blur-[150px]"
        />
        <div
          className="absolute bottom-[-30%] right-[-10%] w-[400px] h-[400px] rounded-full bg-secondary/20 blur-[120px]"
        />
      </div>

      <Container className="relative py-20 md:py-28">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-h1 md:text-display-l text-white">
            Ready to Power Your Future?
          </h2>
          <p className="mt-4 text-body-large text-text-light/80">
            Whether you need a solar installation, UPS system, electrical contracting,
            or ongoing maintenance — our team is here to help.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" variant="outline" asChild>
              <a href={`tel:${siteConfig.phone}`}>
                Call {siteConfig.phoneDisplay}
              </a>
            </Button>
            <Button size="lg" asChild>
              <Link href="/request-quote">
                Request a Free Quote
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          <p className="mt-6 text-caption text-text-light/60">
            Or reach us on{' '}
            <a
              href={`https://wa.me/2348032114496`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-accent-dark underline transition-colors"
            >
              WhatsApp
            </a>{' '}
            for a quick chat.
          </p>
        </div>
      </Container>
    </section>
  )
}
