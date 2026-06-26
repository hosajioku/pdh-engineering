import type { SiteConfig, StatItem, TrustMetric } from '@/types/site'

export const siteConfig: SiteConfig = {
  name: 'PDH Engineering Limited',
  tagline: 'Engineering Excellence Since 2012',
  taglineAlt:
    'Engineering Reliable Power, Energy & Critical Infrastructure Solutions Across Nigeria',
  description:
    'PDH Engineering Limited is a premier engineering, renewable energy, critical power, data centre infrastructure, and electrical solutions company in Nigeria. With 14+ years of experience and 500+ projects delivered, we are your trusted partner for solar energy, UPS systems, electrical contracting, and Schneider Electric solutions.',
  phone: '08032114496',
  phoneDisplay: '0803 211 4496',
  email: 'info@pdhengineeringlimited.com',
  address: {
    street: 'No. 6 Residence Road',
    area: 'Gbagada Phase 2 Estate, Gbagada',
    city: 'Lagos',
    state: 'Lagos State',
    country: 'Nigeria',
    full: 'No. 6 Residence Road, Gbagada Phase 2 Estate, Gbagada, Lagos State, Nigeria',
  },
  social: {
    facebook: 'https://web.facebook.com/people/PDH-Engineering-Limited/100077688597548/',
    linkedin: 'https://www.linkedin.com/company/pdh-engineering-limited',
  },
  hours: 'Mon – Sat: 8:00 AM – 6:00 PM',
  founded: 2012,
  experience: '14+ Years',
  projectsCompleted: 500,
  partners: ['Schneider Electric'],
  certifications: ['DRI Certified'],
  seo: {
    title: 'PDH Engineering Limited | Engineering, Renewable Energy & Critical Power Solutions Nigeria',
    description:
      'PDH Engineering Limited — 14+ years of engineering excellence. Solar energy, UPS systems, electrical contracting, data centre infrastructure & Schneider Electric distributor in Nigeria.',
    keywords: [
      'PDH Engineering',
      'Schneider Electric distributor Nigeria',
      'solar installation Lagos',
      'UPS installation Nigeria',
      'electrical contractor Lagos',
      'data centre power solutions Nigeria',
      'inverter installation Lagos',
      'fire alarm installation Nigeria',
    ],
    ogImage: '/images/og-default.svg',
  },
}

export const trustMetrics: TrustMetric[] = [
  { value: '14+', label: 'Years Experience' },
  { value: '500+', label: 'Projects Delivered' },
  { value: '50+', label: 'Partners & Brands' },
  { value: '98%', label: 'Client Satisfaction' },
]

export const stats: StatItem[] = [
  { number: '14', suffix: '+', label: 'Years of Excellence' },
  { number: '500', suffix: '+', label: 'Projects Completed' },
  { number: '50', suffix: '+', label: 'Partners' },
  { number: '98', suffix: '%', label: 'Client Satisfaction' },
]
