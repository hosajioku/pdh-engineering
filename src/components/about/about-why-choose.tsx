import { Clock, Award, Settings, Shield, Users, MapPin } from 'lucide-react'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { aboutWhyChoose } from '@/data/about'

const iconMap: Record<string, React.ReactNode> = {
  Clock: <Clock className="size-6" />,
  Award: <Award className="size-6" />,
  Settings: <Settings className="size-6" />,
  Shield: <Shield className="size-6" />,
  Users: <Users className="size-6" />,
  MapPin: <MapPin className="size-6" />,
}

export function AboutWhyChoose() {
  return (
    <Section id="why-choose-us">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            Why Choose Us
          </p>
          <h2 className="text-h1 md:text-display-l">
            What Makes PDH Engineering Different
          </h2>
          <p className="mt-4 text-body-large text-text-secondary max-w-2xl mx-auto">
            Experience, partnerships, and a commitment to excellence that sets us apart.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {aboutWhyChoose.map((item) => (
            <div key={item.title} className="flex gap-4">
              <div className="mt-1 flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                {iconMap[item.icon]}
              </div>
              <div>
                <h3 className="text-h4 mb-1.5">{item.title}</h3>
                <p className="text-body text-text-secondary">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
