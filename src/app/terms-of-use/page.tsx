import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'PDH Engineering Limited terms of use — rules and guidelines for using our website and services.',
}

export default function TermsOfUsePage() {
  return (
    <>
      <PageHeader
        title="Terms of Use"
        description="Rules and guidelines for using our website and services."
        breadcrumbs={[{ label: 'Terms of Use', href: '/terms-of-use' }]}
      />
      <Section>
        <Container narrow>
          <div className="prose max-w-none space-y-6 text-body text-text-secondary">
            <h2 className="text-h3 text-text-primary">1. Acceptance of Terms</h2>
            <p>
              By accessing and using this website, you accept and agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our website.
            </p>

            <h2 className="text-h3 text-text-primary">2. Services</h2>
            <p>
              PDH Engineering Limited provides engineering, renewable energy, critical power, and electrical solutions. All services are provided subject to specific terms agreed upon in individual service contracts.
            </p>

            <h2 className="text-h3 text-text-primary">3. Intellectual Property</h2>
            <p>
              All content on this website, including text, graphics, logos, images, and software, is the property of PDH Engineering Limited and is protected by applicable intellectual property laws.
            </p>

            <h2 className="text-h3 text-text-primary">4. Use of Website</h2>
            <p>You agree not to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Use this website for any unlawful purpose</li>
              <li>Attempt to gain unauthorised access to our systems</li>
              <li>Interfere with the proper functioning of the website</li>
              <li>Submit false or misleading information through our forms</li>
            </ul>

            <h2 className="text-h3 text-text-primary">5. Limitation of Liability</h2>
            <p>
              PDH Engineering Limited shall not be liable for any direct, indirect, incidental, or consequential damages arising from the use of or inability to use this website or our services.
            </p>

            <h2 className="text-h3 text-text-primary">6. Governing Law</h2>
            <p>
              These terms shall be governed by and construed in accordance with the laws of the Federal Republic of Nigeria.
            </p>

            <h2 className="text-h3 text-text-primary">7. Contact</h2>
            <p>
              For questions about these Terms of Use, please contact us at{' '}
              <a href="mailto:info@pdhengineeringlimited.com" className="text-primary hover:underline">info@pdhengineeringlimited.com</a>.
            </p>

            <p className="text-caption text-text-secondary/70">Last updated: June 2026</p>
          </div>
        </Container>
      </Section>
    </>
  )
}
