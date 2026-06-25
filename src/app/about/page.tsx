import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { CompanyOverview } from '@/components/about/company-overview'
import { MissionVision } from '@/components/about/mission-vision'
import { CoreValues } from '@/components/about/core-values'
import { HistoryTimeline } from '@/components/about/history-timeline'
import { AboutWhyChoose } from '@/components/about/about-why-choose'
import { Certifications } from '@/components/about/certifications'
import { Leadership } from '@/components/about/leadership'
import { SafetyQuality } from '@/components/about/safety-quality'
import { AboutCTA } from '@/components/about/about-cta'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about PDH Engineering Limited — 14+ years of engineering excellence in solar energy, UPS systems, electrical contracting, and data centre infrastructure across Nigeria.',
  openGraph: {
    title: 'About Us | PDH Engineering Limited',
    description:
      'Learn about PDH Engineering Limited — 14+ years of engineering excellence in solar energy, UPS systems, electrical contracting, and data centre infrastructure across Nigeria.',
  },
  twitter: {
    title: 'About Us | PDH Engineering Limited',
    description:
      'Learn about PDH Engineering Limited — 14+ years of engineering excellence in solar energy, UPS systems, electrical contracting, and data centre infrastructure across Nigeria.',
  },
}

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About PDH Engineering"
        description="Discover our story, mission, and the team behind 14+ years of engineering excellence in Nigeria."
        breadcrumbs={[{ label: 'About', href: '/about' }]}
      />
      <CompanyOverview />
      <MissionVision />
      <CoreValues />
      <HistoryTimeline />
      <AboutWhyChoose />
      <Certifications />
      <Leadership />
      <SafetyQuality />
      <AboutCTA />
    </>
  )
}
