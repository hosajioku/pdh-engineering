import { Image as ImageIcon } from 'lucide-react'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import type { ProjectPageData } from '@/data/project-pages'

export function ProjectGallery({ project }: { project: ProjectPageData }) {
  return (
    <Section id="gallery" background="alt">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            Project Gallery
          </p>
          <h2 className="text-h1 md:text-display-l">Photos</h2>
          <p className="mt-4 text-body-large text-text-secondary max-w-2xl mx-auto">
            Visual highlights from the {project.title.toLowerCase()} project.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Array.from({ length: project.galleryCount }).map((_, i) => (
            <div
              key={i}
              className={`rounded-xl border border-border-light bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center ${
                i === 0 ? 'sm:col-span-2 h-72' : 'h-56'
              }`}
            >
              <div className="text-center">
                <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <ImageIcon className="size-6" />
                </div>
                <p className="text-caption font-medium text-text-secondary">
                  Project Image {i + 1}
                </p>
                <p className="text-caption text-text-secondary/50">Placeholder</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
