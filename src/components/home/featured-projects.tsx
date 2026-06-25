import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { featuredProjects } from '@/data/projects'

export function FeaturedProjects() {
  return (
    <Section id="projects" background="alt">
      <Container>
        <div className="text-center mb-12">
          <p className="text-caption font-semibold text-primary uppercase tracking-wider mb-3">
            Our Work
          </p>
          <h2 className="text-h1 md:text-display-l">
            Featured Projects
          </h2>
          <p className="mt-4 text-body-large text-text-secondary max-w-2xl mx-auto">
            From banking to telecoms and manufacturing — explore some of the projects
            that define our track record.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <Link
              key={project.href}
              href={project.href}
              className="group flex flex-col rounded-xl border border-border-light bg-white overflow-hidden transition-all duration-200 hover:shadow-lg"
            >
              <div className="h-48 bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-h3 text-primary font-bold">
                    {project.category.charAt(0)}
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <span className="text-caption font-semibold text-primary uppercase tracking-wider mb-2">
                  {project.category}
                </span>
                <h3 className="text-h4 mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-body text-text-secondary flex-1 mb-4">
                  {project.description}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                  View Project <ArrowRight className="size-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button variant="secondary" size="lg" asChild>
            <Link href="/projects">
              View All Projects <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </Container>
    </Section>
  )
}
