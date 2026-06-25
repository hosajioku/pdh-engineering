import { BadgeCheck, ShieldCheck, FileCheck } from 'lucide-react'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { certifications } from '@/data/about'

const certIcons = [
  <BadgeCheck className="size-8" key="0" />,
  <ShieldCheck className="size-8" key="1" />,
  <FileCheck className="size-8" key="2" />,
]

export function Certifications() {
  return (
    <Section id="certifications">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            Credentials
          </p>
          <h2 className="text-h1 md:text-display-l">
            Certifications & Compliance
          </h2>
          <p className="mt-4 text-body-large text-text-secondary max-w-2xl mx-auto">
            Our certifications reflect our commitment to quality, safety, and industry standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <div
              key={cert.name}
              className="flex flex-col items-center text-center rounded-xl border border-border-light bg-white p-8"
            >
              <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                {certIcons[i]}
              </div>
              <h3 className="text-h4 mb-2">{cert.name}</h3>
              <p className="text-body text-text-secondary">{cert.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
