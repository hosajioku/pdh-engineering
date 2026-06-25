import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { QuoteForm } from '@/components/forms/quote-form'

export const metadata: Metadata = {
  title: 'Request a Quote',
  description: 'Request a free quotation for engineering services — solar, electrical, CCTV, fire alarm, and more. Get a customized quote within 24 hours.',
  openGraph: {
    title: 'Request a Quote | PDH Engineering Limited',
    description: 'Request a free quotation for engineering services — solar, electrical, CCTV, fire alarm, and more. Get a customized quote within 24 hours.',
  },
  twitter: {
    title: 'Request a Quote | PDH Engineering Limited',
    description: 'Request a free quotation for engineering services — solar, electrical, CCTV, fire alarm, and more. Get a customized quote within 24 hours.',
  },
}

export default function RequestQuotePage() {
  return (
    <>
      <PageHeader
        title="Request a Quote"
        description="Tell us about your project and we'll provide a customized quotation within 24 hours."
        breadcrumbs={[{ label: 'Request Quote', href: '/request-quote' }]}
      />

      <Section>
        <Container narrow>
          <QuoteForm />
        </Container>
      </Section>
    </>
  )
}
