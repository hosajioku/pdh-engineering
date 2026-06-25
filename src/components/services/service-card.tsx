import Link from 'next/link'
import {
  Cable,
  Sun,
  Camera,
  Flame,
  Lock,
  Lightbulb,
  Factory,
  Wrench,
  ArrowRight,
} from 'lucide-react'
import type { ServicePageData } from '@/data/service-pages'

const iconMap: Record<string, React.ReactNode> = {
  Cable: <Cable className="size-7" />,
  Sun: <Sun className="size-7" />,
  Camera: <Camera className="size-7" />,
  Flame: <Flame className="size-7" />,
  Lock: <Lock className="size-7" />,
  Lightbulb: <Lightbulb className="size-7" />,
  Factory: <Factory className="size-7" />,
  Wrench: <Wrench className="size-7" />,
}

export function ServiceCard({ service }: { service: ServicePageData }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex flex-col rounded-xl border border-border-light bg-white p-6 transition-all duration-200 hover:shadow-lg hover:border-primary/30"
    >
      <div className="mb-4 flex size-14 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-200">
        {iconMap[service.icon] || <Cable className="size-7" />}
      </div>

      <h3 className="text-h4 mb-2">{service.title}</h3>
      <p className="text-body text-text-secondary flex-1 mb-4">
        {service.shortDescription}
      </p>

      <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
        Learn More <ArrowRight className="size-3.5" />
      </span>
    </Link>
  )
}
