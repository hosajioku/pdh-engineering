import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import type { ProjectPageData } from '@/data/project-pages'

export function ProjectSummary({ project }: { project: ProjectPageData }) {
  return (
    <Section id="overview">
      <Container>
        <div className="max-w-3xl mx-auto">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            Project Overview
          </p>
          <h2 className="text-h1 md:text-display-l mb-6">About This Project</h2>
          <p className="text-body-large text-text-secondary leading-relaxed">
            {project.description}
          </p>
        </div>
      </Container>
    </Section>
  )
}
