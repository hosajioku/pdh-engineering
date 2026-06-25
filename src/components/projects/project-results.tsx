import { TrendingUp } from 'lucide-react'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import type { ProjectPageData } from '@/data/project-pages'

export function ProjectResults({ project }: { project: ProjectPageData }) {
  return (
    <Section id="results">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            Outcomes
          </p>
          <h2 className="text-h1 md:text-display-l">Results & Impact</h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="rounded-xl border border-border-light bg-white p-8 md:p-10">
            <div className="mb-6 flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <TrendingUp className="size-6" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.results.map((result, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="mt-1 size-2 shrink-0 rounded-full bg-accent" />
                  <span className="text-body text-text-secondary">{result}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
