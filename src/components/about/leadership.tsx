import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { leadershipTeam } from '@/data/about'

export function Leadership() {
  return (
    <Section id="leadership" background="alt">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            Our Team
          </p>
          <h2 className="text-h1 md:text-display-l">
            Leadership
          </h2>
          <p className="mt-4 text-body-large text-text-secondary max-w-2xl mx-auto">
            Meet the experienced professionals driving PDH Engineering forward.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leadershipTeam.map((member) => (
            <div
              key={member.name}
              className="flex flex-col items-center text-center rounded-xl border border-border-light bg-white p-8"
            >
              <div className="mb-4 flex size-24 items-center justify-center rounded-full bg-gradient-to-br from-primary/10 to-secondary/10">
                <span className="text-h2 text-primary font-bold">
                  {member.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                </span>
              </div>
              <h3 className="text-h4 mb-1">{member.name}</h3>
              <p className="text-caption font-semibold text-primary mb-3">{member.role}</p>
              <p className="text-body text-text-secondary">{member.bio}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
