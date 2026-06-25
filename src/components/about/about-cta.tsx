import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'

export function AboutCTA() {
  return (
    <section className="relative overflow-hidden bg-primary">
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div
          className="absolute top-[-30%] right-[-10%] w-[500px] h-[500px] rounded-full bg-accent/20 blur-[150px]"
        />
        <div
          className="absolute bottom-[-30%] left-[-10%] w-[400px] h-[400px] rounded-full bg-secondary/20 blur-[120px]"
        />
      </div>

      <Container className="relative py-20 md:py-28">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-h1 md:text-display-l text-white">
            Let&apos;s Work Together
          </h2>
          <p className="mt-4 text-body-large text-text-light/80">
            Ready to discuss your next project? Our team is here to provide the expertise
            and support you need.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/request-quote">
                Request a Quote
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a
                href="https://wa.me/2348032114496"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="size-4" />
                Chat on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
