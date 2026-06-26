'use client'

import { useActionState, useState } from 'react'
import { Send, Upload } from 'lucide-react'
import { submitQuote } from '@/lib/actions'
import type { FormState } from '@/lib/actions'
import { SuccessState } from '@/components/forms/success-state'
import { ErrorState } from '@/components/forms/error-state'
import { LoadingButton } from '@/components/forms/loading-button'
import { TurnstileWidget } from '@/components/forms/turnstile-widget'

const serviceOptions = [
  'Electrical Engineering',
  'Solar Energy Systems',
  'CCTV & Surveillance',
  'Fire Alarm Systems',
  'Access Control',
  'Smart Home Automation',
  'Industrial Electrical Installation',
  'Maintenance & Support',
  'Other',
]

const budgetOptions = [
  'Under ₦500,000',
  '₦500,000 – ₦2,000,000',
  '₦2,000,000 – ₦5,000,000',
  '₦5,000,000 – ₦10,000,000',
  '₦10,000,000 – ₦50,000,000',
  'Above ₦50,000,000',
  'Not Sure',
]

const timelineOptions = [
  'ASAP — Within 1 week',
  'Within 2–4 weeks',
  '1–3 months',
  '3–6 months',
  'Flexible / No Rush',
  'Just exploring options',
]

export function QuoteForm() {
  const [state, formAction, isPending] = useActionState<FormState, FormData>(submitQuote, null)
  const [fileName, setFileName] = useState<string | null>(null)
  const [turnstileToken, setTurnstileToken] = useState('')

  if (state?.success) {
    return (
      <SuccessState
        title="Quote Request Submitted!"
        message="Thank you for your enquiry. Our team will review your project details and contact you within 24 hours with a customized quotation."
      />
    )
  }

  if (state?.success === false && state.error) {
    return <ErrorState message={state.error} />
  }

  return (
    <form action={formAction} className="space-y-6">
      <div>
        <h3 className="text-h4 mb-4">Personal Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="quote-name" className="block text-sm font-medium text-text-primary mb-1.5">
              Full Name <span className="text-error">*</span>
            </label>
            <input id="quote-name" name="name" type="text" required
              className="w-full rounded-lg border border-border-medium bg-white px-4 py-3 text-body focus-visible:outline-2 focus-visible:outline-primary transition-colors"
              placeholder="Your name" />
          </div>
          <div>
            <label htmlFor="quote-company" className="block text-sm font-medium text-text-primary mb-1.5">
              Company
            </label>
            <input id="quote-company" name="company" type="text"
              className="w-full rounded-lg border border-border-medium bg-white px-4 py-3 text-body focus-visible:outline-2 focus-visible:outline-primary transition-colors"
              placeholder="Your company (optional)" />
          </div>
          <div>
            <label htmlFor="quote-email" className="block text-sm font-medium text-text-primary mb-1.5">
              Email Address <span className="text-error">*</span>
            </label>
            <input id="quote-email" name="email" type="email" required
              className="w-full rounded-lg border border-border-medium bg-white px-4 py-3 text-body focus-visible:outline-2 focus-visible:outline-primary transition-colors"
              placeholder="you@example.com" />
          </div>
          <div>
            <label htmlFor="quote-phone" className="block text-sm font-medium text-text-primary mb-1.5">
              Phone Number <span className="text-error">*</span>
            </label>
            <input id="quote-phone" name="phone" type="tel" required
              className="w-full rounded-lg border border-border-medium bg-white px-4 py-3 text-body focus-visible:outline-2 focus-visible:outline-primary transition-colors"
              placeholder="0803 211 4496" />
          </div>
        </div>
      </div>

      <div className="border-t border-border-light pt-6">
        <h3 className="text-h4 mb-4">Project Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="quote-service" className="block text-sm font-medium text-text-primary mb-1.5">
              Service Required <span className="text-error">*</span>
            </label>
            <select id="quote-service" name="service" required defaultValue=""
              className="w-full rounded-lg border border-border-medium bg-white px-4 py-3 text-body focus-visible:outline-2 focus-visible:outline-primary transition-colors">
              <option value="" disabled>Select a service</option>
              {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="quote-location" className="block text-sm font-medium text-text-primary mb-1.5">
              Project Location <span className="text-error">*</span>
            </label>
            <input id="quote-location" name="projectLocation" type="text" required
              className="w-full rounded-lg border border-border-medium bg-white px-4 py-3 text-body focus-visible:outline-2 focus-visible:outline-primary transition-colors"
              placeholder="City, State" />
          </div>
          <div>
            <label htmlFor="quote-budget" className="block text-sm font-medium text-text-primary mb-1.5">
              Budget Range
            </label>
            <select id="quote-budget" name="budgetRange" defaultValue=""
              className="w-full rounded-lg border border-border-medium bg-white px-4 py-3 text-body focus-visible:outline-2 focus-visible:outline-primary transition-colors">
              <option value="" disabled>Select budget range (optional)</option>
              {budgetOptions.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="quote-timeline" className="block text-sm font-medium text-text-primary mb-1.5">
              Timeline
            </label>
            <select id="quote-timeline" name="timeline" defaultValue=""
              className="w-full rounded-lg border border-border-medium bg-white px-4 py-3 text-body focus-visible:outline-2 focus-visible:outline-primary transition-colors">
              <option value="" disabled>Select timeline (optional)</option>
              {timelineOptions.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="quote-desc" className="block text-sm font-medium text-text-primary mb-1.5">
          Project Description <span className="text-error">*</span>
        </label>
        <textarea id="quote-desc" name="projectDescription" required rows={5}
          className="w-full rounded-lg border border-border-medium bg-white px-4 py-3 text-body focus-visible:outline-2 focus-visible:outline-primary transition-colors resize-y"
          placeholder="Describe your project in detail — scope, requirements, any specific equipment or brands you prefer..." />
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-1.5">
          Attachments (optional)
        </label>
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer rounded-lg border border-border-medium bg-white px-4 py-3 text-body text-text-secondary hover:border-primary/30 transition-colors">
            <Upload className="size-4" />
            <span>{fileName || 'Upload file...'}</span>
            <input
              type="file"
              className="sr-only"
              accept=".pdf,.doc,.docx,.jpg,.png,.dwg"
              onChange={(e) => setFileName(e.target.files?.[0]?.name || null)}
              name="attachment"
            />
          </label>
          <span className="text-caption text-text-secondary">PDF, DOC, DWG, JPG (max 10MB)</span>
        </div>
      </div>

      <div>
        <label htmlFor="quote-preferred" className="block text-sm font-medium text-text-primary mb-1.5">
          Preferred Contact Method
        </label>
        <select id="quote-preferred" name="preferredContact" defaultValue="email"
          className="w-full rounded-lg border border-border-medium bg-white px-4 py-3 text-body focus-visible:outline-2 focus-visible:outline-primary transition-colors">
          <option value="email">Email</option>
          <option value="phone">Phone</option>
          <option value="whatsapp">WhatsApp</option>
        </select>
      </div>

      <TurnstileWidget onToken={setTurnstileToken} />
      <input type="hidden" name="turnstileToken" value={turnstileToken} />

      <LoadingButton type="submit" isLoading={isPending} size="lg">
        <Send className="size-4" />
        Submit Quote Request
      </LoadingButton>
      <p className="text-caption text-text-secondary text-center">
        By submitting, you agree to our{' '}
        <a href="/privacy-policy" className="text-primary underline hover:no-underline">
          Privacy Policy
        </a>.
      </p>
    </form>
  )
}
