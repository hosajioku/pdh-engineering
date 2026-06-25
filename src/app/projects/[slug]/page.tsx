import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { projectPages, getProjectBySlug } from '@/data/project-pages'
import { ProjectHero } from '@/components/projects/project-hero'
import { ProjectSummary } from '@/components/projects/project-summary'
import { ProjectDetails } from '@/components/projects/project-details'
import { ProjectTechnologies } from '@/components/projects/project-technologies'
import { ProjectGallery } from '@/components/projects/project-gallery'
import { ProjectResults } from '@/components/projects/project-results'
import { ProjectCTA } from '@/components/projects/project-cta'
import { RelatedProjects } from '@/components/projects/related-projects'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return projectPages.map((project) => ({
    slug: project.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) return {}

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} | PDH Engineering Limited`,
      description: project.summary,
    },
    twitter: {
      title: `${project.title} | PDH Engineering Limited`,
      description: project.summary,
    },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) notFound()

  return (
    <>
      <ProjectHero project={project} />
      <ProjectSummary project={project} />
      <ProjectDetails project={project} />
      <ProjectTechnologies project={project} />
      <ProjectGallery project={project} />
      <ProjectResults project={project} />
      <ProjectCTA />
      <RelatedProjects project={project} />
    </>
  )
}
