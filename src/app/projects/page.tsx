import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { ProjectCard } from '@/components/projects/project-card'
import { ProjectCTA } from '@/components/projects/project-cta'
import { projectPages, getAllCategories } from '@/data/project-pages'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Explore our portfolio of engineering projects — solar installations, electrical contracting, fire alarm systems, CCTV, smart home automation, and industrial electrical work.',
  openGraph: {
    title: 'Projects | PDH Engineering Limited',
    description:
      'Explore our portfolio of engineering projects — solar installations, electrical contracting, fire alarm systems, CCTV, smart home automation, and industrial electrical work.',
  },
  twitter: {
    title: 'Projects | PDH Engineering Limited',
    description:
      'Explore our portfolio of engineering projects — solar installations, electrical contracting, fire alarm systems, CCTV, smart home automation, and industrial electrical work.',
  },
}

export default function ProjectsPage() {
  const categories = getAllCategories()

  return (
    <>
      <PageHeader
        title="Our Projects"
        description="Real projects, real results. Explore our portfolio of successfully delivered engineering solutions across industries."
        breadcrumbs={[{ label: 'Projects', href: '/projects' }]}
      />

      {categories.length > 0 && (
        <Section>
          <Container>
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((cat) => (
                <span
                  key={cat.slug}
                  className="rounded-lg border border-border-medium bg-white px-4 py-2 text-caption font-medium text-text-secondary"
                >
                  {cat.name} ({cat.count})
                </span>
              ))}
            </div>
          </Container>
        </Section>
      )}

      <Section background="alt">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectPages.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </Section>

      <ProjectCTA />
    </>
  )
}
