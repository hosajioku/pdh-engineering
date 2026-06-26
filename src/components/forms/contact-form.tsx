'use client'

import { useState } from 'react'
import { useActionState } from 'react'
import { Send } from 'lucide-react'
import { submitContact } from '@/lib/actions'
import type { FormState } from '@/lib/actions'
import { SuccessState } from '@/components/forms/success-state'
import { ErrorState } from '@/components/forms/error-state'
import { LoadingButton } from '@/components/forms/loading-button'
import { TurnstileWidget } from '@/components/forms/turnstile-widget'

export function ContactForm() {
  const [turnstileToken, setTurnstileToken] = useState('')
  const [state, formAction, isPending] = useActionState<FormState, FormData>(submitContact, null)

  if (state?.success) {
    return <SuccessState />
  }

  if (state?.success === false && state.error) {
    return <ErrorState message={state.error} />
  }

  return (
    <form action={formAction} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-text-primary mb-1.5">
            Full Name <span className="text-error">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            className="w-full rounded-lg border border-border-medium bg-white px-4 py-3 text-body text-text-primary placeholder:text-text-secondary/50 focus-visible:outline-2 focus-visible:outline-primary transition-colors"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-text-primary mb-1.5">
            Email Address <span className="text-error">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            className="w-full rounded-lg border border-border-medium bg-white px-4 py-3 text-body text-text-primary placeholder:text-text-secondary/50 focus-visible:outline-2 focus-visible:outline-primary transition-colors"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-text-primary mb-1.5">
            Phone Number <span className="text-error">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            className="w-full rounded-lg border border-border-medium bg-white px-4 py-3 text-body text-text-primary placeholder:text-text-secondary/50 focus-visible:outline-2 focus-visible:outline-primary transition-colors"
            placeholder="0803 211 4496"
          />
        </div>
        <div>
          <label htmlFor="contact-company" className="block text-sm font-medium text-text-primary mb-1.5">
            Company
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            className="w-full rounded-lg border border-border-medium bg-white px-4 py-3 text-body text-text-primary placeholder:text-text-secondary/50 focus-visible:outline-2 focus-visible:outline-primary transition-colors"
            placeholder="Your company (optional)"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-preferred" className="block text-sm font-medium text-text-primary mb-1.5">
          Preferred Contact Method
        </label>
        <select
          id="contact-preferred"
          name="preferredContact"
          defaultValue="email"
          className="w-full rounded-lg border border-border-medium bg-white px-4 py-3 text-body text-text-primary focus-visible:outline-2 focus-visible:outline-primary transition-colors"
        >
          <option value="email">Email</option>
          <option value="phone">Phone</option>
          <option value="whatsapp">WhatsApp</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-text-primary mb-1.5">
          Message <span className="text-error">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          className="w-full rounded-lg border border-border-medium bg-white px-4 py-3 text-body text-text-primary placeholder:text-text-secondary/50 focus-visible:outline-2 focus-visible:outline-primary transition-colors resize-y"
          placeholder="How can we help you?"
        />
      </div>

      <TurnstileWidget onToken={setTurnstileToken} />
      <input type="hidden" name="turnstileToken" value={turnstileToken} />

      <LoadingButton type="submit" isLoading={isPending} size="lg">
        <Send className="size-4" />
        Send Message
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
