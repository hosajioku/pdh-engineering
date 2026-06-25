import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { ProjectPageData } from '@/data/project-pages'

export function ProjectCard({ project }: { project: ProjectPageData }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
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
          {project.summary}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-caption text-text-secondary">{project.client}</span>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
            View Project <ArrowRight className="size-3.5" />
          </span>
        </div>
      </div>
    </Link>
  )
}
