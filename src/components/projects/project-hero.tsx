import Link from 'next/link'
import type { ProjectPageData } from '@/data/project-pages'

export function ProjectHero({ project }: { project: ProjectPageData }) {
  return (
    <section className="relative overflow-hidden bg-primary">
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 40%, rgba(255,255,255,0.15) 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="container-max py-16 md:py-24">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-sm text-text-light/70">
            <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
            <li><span className="mx-1">/</span></li>
            <li><Link href="/projects" className="hover:text-accent transition-colors">Projects</Link></li>
            <li><span className="mx-1">/</span></li>
            <li className="text-text-light" aria-current="page">{project.title}</li>
          </ol>
        </nav>

        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-accent/15 text-accent px-3 py-1 text-caption font-semibold mb-4">
            {project.category}
          </span>
          <h1 className="text-display-l md:text-display-xl text-white">
            {project.title}
          </h1>
          <p className="mt-4 text-body-large text-text-light/80 leading-relaxed">
            {project.summary}
          </p>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-text-light/60">
            <span>Client: <strong className="text-text-light">{project.client}</strong></span>
            <span>Industry: <strong className="text-text-light">{project.industry}</strong></span>
            <span>Location: <strong className="text-text-light">{project.location}</strong></span>
            <span>Duration: <strong className="text-text-light">{project.duration}</strong></span>
          </div>
        </div>
      </div>
    </section>
  )
}
