import { Search, PenTool, Settings, ShieldCheck } from 'lucide-react'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'

const steps = [
  {
    step: 1,
    title: 'Discovery & Assessment',
    description: 'We begin with a thorough site assessment and needs analysis to understand your requirements, load profile, and infrastructure constraints.',
    icon: <Search className="size-6" />,
  },
  {
    step: 2,
    title: 'Design & Proposal',
    description: 'Our engineers design a tailored solution with detailed schematics, equipment selection, and a transparent cost estimate.',
    icon: <PenTool className="size-6" />,
  },
  {
    step: 3,
    title: 'Installation & Commissioning',
    description: 'Certified technicians handle installation, wiring, configuration, and rigorous testing to ensure everything performs as designed.',
    icon: <Settings className="size-6" />,
  },
  {
    step: 4,
    title: 'Support & Maintenance',
    description: 'We provide ongoing maintenance, remote monitoring, and 24/7 emergency support to keep your systems running reliably.',
    icon: <ShieldCheck className="size-6" />,
  },
]

export function Process() {
  return (
    <Section id="how-we-work" background="alt">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            How We Work
          </p>
          <h2 className="text-h1 md:text-display-l">
            Our Proven Process
          </h2>
          <p className="mt-4 text-body-large text-text-secondary max-w-2xl mx-auto">
            From first contact to long-term support, we follow a structured approach
            that ensures quality, transparency, and peace of mind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s) => (
            <div key={s.step} className="relative flex flex-col items-center text-center">
              <div className="relative mb-6">
                <div className="flex size-16 items-center justify-center rounded-full bg-primary text-white">
                  {s.icon}
                </div>
                <span className="absolute -top-2 -right-2 flex size-7 items-center justify-center rounded-full bg-accent text-caption font-bold text-white">
                  {s.step}
                </span>
              </div>
              <h3 className="text-h4 mb-2">{s.title}</h3>
              <p className="text-body text-text-secondary">{s.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
