import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'PDH Engineering Limited privacy policy — how we collect, use, and protect your personal information.',
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        title="Privacy Policy"
        description="How we collect, use, and protect your personal information."
        breadcrumbs={[{ label: 'Privacy Policy', href: '/privacy-policy' }]}
      />
      <Section>
        <Container narrow>
          <div className="prose max-w-none space-y-6 text-body text-text-secondary">
            <h2 className="text-h3 text-text-primary">1. Introduction</h2>
            <p>
              PDH Engineering Limited (&ldquo;PDH Engineering,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) is committed to protecting the privacy of individuals who visit our website and use our services. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
            </p>

            <h2 className="text-h3 text-text-primary">2. Information We Collect</h2>
            <p>
              We may collect personal information that you voluntarily provide to us when you fill out forms on our website, including:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Name and contact information (email address, phone number)</li>
              <li>Company name and job title</li>
              <li>Project details and requirements</li>
              <li>Any other information you choose to provide</li>
            </ul>

            <h2 className="text-h3 text-text-primary">3. How We Use Your Information</h2>
            <p>We use the information we collect for the following purposes:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>To respond to your enquiries and provide quotations</li>
              <li>To deliver our services and fulfil contracts</li>
              <li>To improve our website and services</li>
              <li>To send relevant communications with your consent</li>
              <li>To comply with legal obligations</li>
            </ul>

            <h2 className="text-h3 text-text-primary">4. Data Protection</h2>
            <p>
              We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction.
            </p>

            <h2 className="text-h3 text-text-primary">5. Third-Party Disclosure</h2>
            <p>
              We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as required by law or as necessary to provide our services.
            </p>

            <h2 className="text-h3 text-text-primary">6. Your Rights</h2>
            <p>
              You have the right to request access to, correction of, or deletion of your personal information held by us. To exercise these rights, please contact us using the information below.
            </p>

            <h2 className="text-h3 text-text-primary">7. Contact</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at{' '}
              <a href="mailto:info@pdhengineeringlimited.com" className="text-primary hover:underline">info@pdhengineeringlimited.com</a>.
            </p>

            <p className="text-caption text-text-secondary/70">Last updated: June 2026</p>
          </div>
        </Container>
      </Section>
    </>
  )
}
