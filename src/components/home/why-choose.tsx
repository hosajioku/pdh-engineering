import { Award, Shield, Users, HeadphonesIcon, Clock, TrendingUp } from 'lucide-react'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'

const reasons = [
  {
    title: '14+ Years of Experience',
    description: 'Since 2012, we have delivered 500+ projects across Nigeria, building deep expertise in power and infrastructure.',
    icon: <Clock className="size-6" />,
  },
  {
    title: 'Schneider Electric Authorized Distributor',
    description: 'Certified partner delivering genuine Schneider Electric products with full warranty and technical support.',
    icon: <Award className="size-6" />,
  },
  {
    title: 'End-to-End Solutions',
    description: 'From design and procurement to installation, commissioning, and ongoing maintenance — we handle it all.',
    icon: <Shield className="size-6" />,
  },
  {
    title: 'Expert Team',
    description: 'Our engineers are DRI certified, continuously trained, and experienced across diverse industry verticals.',
    icon: <Users className="size-6" />,
  },
  {
    title: '24/7 Support',
    description: 'Round-the-clock emergency support and maintenance services to keep your critical systems running.',
    icon: <HeadphonesIcon className="size-6" />,
  },
  {
    title: 'Proven Track Record',
    description: '98% client satisfaction rate with repeat engagements from leading banks, telcos, and manufacturing firms.',
    icon: <TrendingUp className="size-6" />,
  },
]

export function WhyChoose() {
  return (
    <Section id="why-choose">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            Why PDH Engineering
          </p>
          <h2 className="text-h1 md:text-display-l">
            Built on Expertise, Driven by Excellence
          </h2>
          <p className="mt-4 text-body-large text-text-secondary max-w-2xl mx-auto">
            What sets us apart is not just what we do, but how we do it — with integrity,
            precision, and an unwavering commitment to quality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="flex gap-4"
            >
              <div className="mt-1 flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                {reason.icon}
              </div>
              <div>
                <h3 className="text-h4 mb-1.5">{reason.title}</h3>
                <p className="text-body text-text-secondary">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
