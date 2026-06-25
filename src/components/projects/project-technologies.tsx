import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import type { ProjectPageData } from '@/data/project-pages'

export function ProjectTechnologies({ project }: { project: ProjectPageData }) {
  return (
    <Section id="technologies">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            What We Used
          </p>
          <h2 className="text-h1 md:text-display-l">Technologies & Equipment</h2>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {project.technologies.map((tech, i) => (
            <span
              key={i}
              className="rounded-lg border border-border-medium bg-white px-5 py-2.5 text-body font-medium text-text-primary hover:border-primary/30 hover:bg-primary/5 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </Container>
    </Section>
  )
}
