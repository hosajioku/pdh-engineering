import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'PDH Engineering Limited cookie policy — how we use cookies and similar technologies on our website.',
}

export default function CookiePolicyPage() {
  return (
    <>
      <PageHeader
        title="Cookie Policy"
        description="How we use cookies and similar technologies on our website."
        breadcrumbs={[{ label: 'Cookie Policy', href: '/cookie-policy' }]}
      />
      <Section>
        <Container narrow>
          <div className="prose max-w-none space-y-6 text-body text-text-secondary">
            <h2 className="text-h3 text-text-primary">1. What Are Cookies</h2>
            <p>
              Cookies are small text files that are placed on your device when you visit a website. They help the website remember your preferences and improve your browsing experience.
            </p>

            <h2 className="text-h3 text-text-primary">2. How We Use Cookies</h2>
            <p>We use cookies for the following purposes:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong>Essential cookies:</strong> Required for the website to function properly</li>
              <li><strong>Analytics cookies:</strong> Help us understand how visitors use our website</li>
              <li><strong>Preference cookies:</strong> Remember your settings and preferences</li>
            </ul>

            <h2 className="text-h3 text-text-primary">3. Third-Party Cookies</h2>
            <p>
              We may use third-party services that set their own cookies. These services include analytics providers and embedded content. We do not control these cookies.
            </p>

            <h2 className="text-h3 text-text-primary">4. Managing Cookies</h2>
            <p>
              You can control and manage cookies in your browser settings. Please note that disabling certain cookies may affect the functionality of our website.
            </p>

            <h2 className="text-h3 text-text-primary">5. Contact</h2>
            <p>
              If you have questions about our use of cookies, please contact us at{' '}
              <a href="mailto:info@pdhengineeringlimited.com" className="text-primary hover:underline">info@pdhengineeringlimited.com</a>.
            </p>

            <p className="text-caption text-text-secondary/70">Last updated: June 2026</p>
          </div>
        </Container>
      </Section>
    </>
  )
}
