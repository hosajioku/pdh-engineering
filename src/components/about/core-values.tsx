import {
  Shield,
  Award,
  Lightbulb,
  Heart,
  Handshake,
  Users,
} from 'lucide-react'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { coreValues } from '@/data/about'

const iconMap: Record<string, React.ReactNode> = {
  Shield: <Shield className="size-6" />,
  Award: <Award className="size-6" />,
  Lightbulb: <Lightbulb className="size-6" />,
  Heart: <Heart className="size-6" />,
  Handshake: <Handshake className="size-6" />,
  Users: <Users className="size-6" />,
}

export function CoreValues() {
  return (
    <Section id="core-values">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            What We Stand For
          </p>
          <h2 className="text-h1 md:text-display-l">
            Our Core Values
          </h2>
          <p className="mt-4 text-body-large text-text-secondary max-w-2xl mx-auto">
            These principles guide every decision we make and every project we deliver.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {coreValues.map((value) => (
            <div key={value.title} className="flex gap-4">
              <div className="mt-1 flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                {iconMap[value.icon]}
              </div>
              <div>
                <h3 className="text-h4 mb-1.5">{value.title}</h3>
                <p className="text-body text-text-secondary">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
