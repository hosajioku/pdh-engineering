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
} from 'lucide-react'
import type { ServicePageData } from '@/data/service-pages'

const heroIconMap: Record<string, React.ReactNode> = {
  Cable: <Cable className="size-12" />,
  Sun: <Sun className="size-12" />,
  Camera: <Camera className="size-12" />,
  Flame: <Flame className="size-12" />,
  Lock: <Lock className="size-12" />,
  Lightbulb: <Lightbulb className="size-12" />,
  Factory: <Factory className="size-12" />,
  Wrench: <Wrench className="size-12" />,
}

export function ServiceHero({ service }: { service: ServicePageData }) {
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
            <li>
              <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            </li>
            <li>
              <span className="mx-1">/</span>
            </li>
            <li>
              <Link href="/services" className="hover:text-accent transition-colors">Services</Link>
            </li>
            <li>
              <span className="mx-1">/</span>
            </li>
            <li className="text-text-light" aria-current="page">
              {service.title}
            </li>
          </ol>
        </nav>

        <div className="flex items-start gap-6">
          <div className="hidden md:flex size-20 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white">
            {heroIconMap[service.icon]}
          </div>
          <div className="max-w-3xl">
            <h1 className="text-display-l md:text-display-xl text-white">
              {service.title}
            </h1>
            <p className="mt-4 text-body-large text-text-light/80 leading-relaxed">
              {service.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
