import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { historyMilestones } from '@/data/about'

export function HistoryTimeline() {
  return (
    <Section id="history" background="alt">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            Our Journey
          </p>
          <h2 className="text-h1 md:text-display-l">
            Company History
          </h2>
          <p className="mt-4 text-body-large text-text-secondary max-w-2xl mx-auto">
            A decade of growth, milestones, and engineering excellence.
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-border-medium hidden md:block" />

          <div className="space-y-10">
            {historyMilestones.map((milestone) => (
              <div key={milestone.year} className="relative md:pl-14">
                <div className="hidden md:flex absolute left-0 top-1 size-10 items-center justify-center rounded-full bg-primary text-white text-sm font-bold">
                  {milestone.year.toString().slice(-2)}
                </div>

                <div className="md:hidden mb-2">
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-caption font-semibold text-primary">
                    {milestone.year}
                  </span>
                </div>

                <div className="rounded-xl border border-border-light bg-white p-6">
                  <h3 className="text-h4 mb-2">{milestone.title}</h3>
                  <p className="text-body text-text-secondary">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}
