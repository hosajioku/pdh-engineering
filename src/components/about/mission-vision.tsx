import { Crosshair, Eye } from 'lucide-react'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { missionVision } from '@/data/about'

export function MissionVision() {
  return (
    <Section id="mission-vision" background="alt">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            Our Purpose
          </p>
          <h2 className="text-h1 md:text-display-l">
            Mission & Vision
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-xl border border-border-light bg-white p-8 md:p-10">
            <div className="mb-5 flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Crosshair className="size-6" />
            </div>
            <h3 className="text-h2 mb-4">Our Mission</h3>
            <p className="text-body-large text-text-secondary leading-relaxed">
              {missionVision.mission}
            </p>
          </div>

          <div className="rounded-xl border border-border-light bg-white p-8 md:p-10">
            <div className="mb-5 flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Eye className="size-6" />
            </div>
            <h3 className="text-h2 mb-4">Our Vision</h3>
            <p className="text-body-large text-text-secondary leading-relaxed">
              {missionVision.vision}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  )
}
