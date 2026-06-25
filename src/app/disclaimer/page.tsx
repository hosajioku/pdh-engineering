import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'

export const metadata: Metadata = {
  title: 'Disclaimer',
  description: 'PDH Engineering Limited disclaimer — limitations of liability and general information about our website content.',
}

export default function DisclaimerPage() {
  return (
    <>
      <PageHeader
        title="Disclaimer"
        description="Limitations of liability and general information about our website content."
        breadcrumbs={[{ label: 'Disclaimer', href: '/disclaimer' }]}
      />
      <Section>
        <Container narrow>
          <div className="prose max-w-none space-y-6 text-body text-text-secondary">
            <h2 className="text-h3 text-text-primary">1. General Information</h2>
            <p>
              The information provided on this website is for general informational purposes only. While we strive to keep the information accurate and up to date, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, or availability of the information.
            </p>

            <h2 className="text-h3 text-text-primary">2. Professional Advice</h2>
            <p>
              The content on this website does not constitute professional engineering advice. You should consult with qualified professionals for advice specific to your situation.
            </p>

            <h2 className="text-h3 text-text-primary">3. Calculator Estimates</h2>
            <p>
              The calculators provided on our website are for estimation purposes only. Actual system designs, costs, and performance may vary. A professional site assessment is required for accurate quotations and system designs.
            </p>

            <h2 className="text-h3 text-text-primary">4. External Links</h2>
            <p>
              Our website may contain links to external websites. We are not responsible for the content or practices of these third-party sites.
            </p>

            <h2 className="text-h3 text-text-primary">5. Limitation of Liability</h2>
            <p>
              In no event shall PDH Engineering Limited be liable for any loss or damage arising from the use of this website or reliance on any information provided herein.
            </p>

            <h2 className="text-h3 text-text-primary">6. Contact</h2>
            <p>
              For questions about this disclaimer, please contact us at{' '}
              <a href="mailto:info@pdhengineeringlimited.com" className="text-primary hover:underline">info@pdhengineeringlimited.com</a>.
            </p>

            <p className="text-caption text-text-secondary/70">Last updated: June 2026</p>
          </div>
        </Container>
      </Section>
    </>
  )
}
