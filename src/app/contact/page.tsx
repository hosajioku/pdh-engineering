import type { Metadata } from 'next'
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'
import { PageHeader } from '@/components/ui/page-header'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { ContactForm } from '@/components/forms/contact-form'
import { Button } from '@/components/ui/button'
import { MapPlaceholder } from '@/components/ui/map-placeholder'
import { siteConfig } from '@/constants/site'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with PDH Engineering. Call, email, or visit our office in Lagos. We are ready to discuss your engineering needs.',
  openGraph: {
    title: 'Contact Us | PDH Engineering Limited',
    description: 'Get in touch with PDH Engineering. Call, email, or visit our office in Lagos. We are ready to discuss your engineering needs.',
  },
  twitter: {
    title: 'Contact Us | PDH Engineering Limited',
    description: 'Get in touch with PDH Engineering. Call, email, or visit our office in Lagos. We are ready to discuss your engineering needs.',
  },
}

interface ContactLine {
  label: string
  value: string
  href?: string
}

const contactMethods: { icon: React.ReactNode; title: string; lines: ContactLine[] }[] = [
  {
    icon: <Phone className="size-5" />,
    title: 'Phone',
    lines: [
      { label: 'Main Line', value: siteConfig.phoneDisplay, href: `tel:${siteConfig.phone}` },
      { label: 'WhatsApp', value: 'Chat with us', href: 'https://wa.me/2348032114496' },
    ],
  },
  {
    icon: <Mail className="size-5" />,
    title: 'Email',
    lines: [
      { label: 'General Enquiries', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    ],
  },
  {
    icon: <MapPin className="size-5" />,
    title: 'Office Address',
    lines: [
      { label: 'Head Office', value: siteConfig.address.full },
    ],
  },
  {
    icon: <Clock className="size-5" />,
    title: 'Business Hours',
    lines: [
      { label: 'Weekdays', value: 'Mon – Fri: 8:00 AM – 6:00 PM' },
      { label: 'Saturday', value: '8:00 AM – 4:00 PM' },
      { label: 'Sunday', value: 'Closed' },
    ],
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        description="We're here to help. Reach out to discuss your project or ask any questions."
        breadcrumbs={[{ label: 'Contact', href: '/contact' }]}
      />

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <h2 className="text-h1 md:text-display-l mb-6">Get in Touch</h2>
              <p className="text-body-large text-text-secondary mb-8">
                Fill out the form and our team will get back to you within 24 hours.
              </p>
              <ContactForm />
            </div>

            <div>
              <h2 className="text-h1 md:text-display-l mb-6">Contact Information</h2>
              <div className="space-y-6">
                {contactMethods.map((method) => (
                  <div key={method.title} className="flex gap-4">
                    <div className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      {method.icon}
                    </div>
                    <div>
                      <h3 className="text-h4 mb-2">{method.title}</h3>
                      <ul className="space-y-1">
                        {method.lines.map((line, i) => (
                          <li key={i} className="text-body text-text-secondary">
                            <span className="text-caption text-text-secondary/70">{line.label}: </span>
                            {line.href ? (
                              <a href={line.href} className="hover:text-primary transition-colors">
                                {line.value}
                              </a>
                            ) : (
                              <span>{line.value}</span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 p-6 rounded-xl border border-border-light bg-background-alt">
                <h3 className="text-h4 mb-3">Emergency Support</h3>
                <p className="text-body text-text-secondary mb-4">
                  For urgent electrical, UPS, or power system issues, call our 24/7 support line.
                </p>
                <Button variant="call" size="default" asChild>
                  <a href={`tel:${siteConfig.phone}`}>
                    <Phone className="size-4" />
                    Call {siteConfig.phoneDisplay}
                  </a>
                </Button>
              </div>

              <div className="mt-8 rounded-xl border border-border-light overflow-hidden h-64">
                <MapPlaceholder />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section background="alt">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <MessageCircle className="size-8" />
            </div>
            <h2 className="text-h1 md:text-display-l mb-4">Prefer WhatsApp?</h2>
            <p className="text-body-large text-text-secondary mb-6">
              Chat with our team directly on WhatsApp for quick enquiries.
            </p>
            <Button variant="whatsapp" size="lg" asChild>
              <a href="https://wa.me/2348032114496" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-4" />
                Chat on WhatsApp
              </a>
            </Button>
          </div>
        </Container>
      </Section>
    </>
  )
}
