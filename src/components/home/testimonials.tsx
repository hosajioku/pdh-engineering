import { Star } from 'lucide-react'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { testimonials } from '@/data/testimonials'

export function Testimonials() {
  return (
    <Section id="testimonials">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            Testimonials
          </p>
          <h2 className="text-h1 md:text-display-l">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-body-large text-text-secondary max-w-2xl mx-auto">
            Don&apos;t take our word for it — hear from the organizations we&apos;ve partnered with.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="flex flex-col rounded-xl border border-border-light bg-white p-8"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="size-4 fill-accent text-accent" />
                ))}
              </div>
              <blockquote className="text-body text-text-secondary flex-1 mb-6 leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="border-t border-border-light pt-4">
                <p className="text-sm font-semibold text-text-primary">{t.author}</p>
                <p className="text-caption text-text-secondary">
                  {t.role}, {t.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
