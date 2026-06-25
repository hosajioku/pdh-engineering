export interface SiteConfig {
  name: string
  tagline: string
  taglineAlt: string
  description: string
  phone: string
  phoneDisplay: string
  email: string
  address: {
    street: string
    area: string
    city: string
    state: string
    country: string
    full: string
  }
  social: {
    facebook: string
    linkedin?: string
    instagram?: string
    youtube?: string
  }
  hours: string
  founded: number
  experience: string
  projectsCompleted: number
  partners: string[]
  certifications: string[]
  seo: {
    title: string
    description: string
    keywords: string[]
    ogImage: string
  }
}

export interface TrustMetric {
  value: string
  label: string
}

export interface StatItem {
  number: string
  suffix?: string
  label: string
}
