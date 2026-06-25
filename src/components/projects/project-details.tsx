import { CheckCircle2, AlertTriangle, Lightbulb } from 'lucide-react'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import type { ProjectPageData } from '@/data/project-pages'

export function ProjectDetails({ project }: { project: ProjectPageData }) {
  return (
    <Section id="details" background="alt">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <div className="mb-5 flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <CheckCircle2 className="size-6" />
            </div>
            <h3 className="text-h2 mb-6">Scope of Work</h3>
            <ul className="space-y-3">
              {project.scope.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="size-5 mt-0.5 shrink-0 text-primary" />
                  <span className="text-body text-text-secondary">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-10">
            <div>
              <div className="mb-5 flex size-12 items-center justify-center rounded-lg bg-warning/10 text-warning">
                <AlertTriangle className="size-6" />
              </div>
              <h3 className="text-h2 mb-6">Challenges</h3>
              <ul className="space-y-3">
                {project.challenges.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="size-1.5 mt-2 shrink-0 rounded-full bg-warning" />
                    <span className="text-body text-text-secondary">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-5 flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Lightbulb className="size-6" />
              </div>
              <h3 className="text-h2 mb-6">Solutions Implemented</h3>
              <ul className="space-y-3">
                {project.solutions.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="size-1.5 mt-2 shrink-0 rounded-full bg-primary" />
                    <span className="text-body text-text-secondary">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
