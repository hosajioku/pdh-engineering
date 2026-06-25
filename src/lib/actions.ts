'use server'

import { contactSchema, quoteSchema, newsletterSchema } from '@/lib/validation'
import { verifyTurnstileToken } from '@/lib/turnstile'
import { sendEmail, buildContactEmailHtml, buildQuoteEmailHtml } from '@/lib/email'
import { siteConfig } from '@/constants/site'

export type FormState = {
  success: boolean
  error?: string
} | null

export async function submitContact(prevState: FormState, data: FormData): Promise<FormState> {
  const raw: Record<string, unknown> = {}
  for (const [key, value] of data.entries()) {
    if (typeof value === 'string') raw[key] = value
  }

  const parsed = contactSchema.safeParse(raw)
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues.map((e) => e.message).join(', ') }
  }

  const turnstileValid = await verifyTurnstileToken(parsed.data.turnstileToken)
  if (!turnstileValid) {
    return { success: false, error: 'Security verification failed. Please try again.' }
  }

  const emailResult = await sendEmail({
    to: siteConfig.email,
    subject: `New Contact Enquiry from ${parsed.data.name}`,
    html: buildContactEmailHtml(parsed.data as unknown as Record<string, string>),
    replyTo: parsed.data.email,
  })

  if (!emailResult.success) {
    return { success: false, error: 'Failed to send message. Please try again later.' }
  }

  return { success: true }
}

export async function submitQuote(prevState: FormState, data: FormData): Promise<FormState> {
  const raw: Record<string, unknown> = {}
  for (const [key, value] of data.entries()) {
    if (typeof value === 'string') raw[key] = value
  }

  const parsed = quoteSchema.safeParse(raw)
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues.map((e) => e.message).join(', ') }
  }

  const turnstileValid = await verifyTurnstileToken(parsed.data.turnstileToken)
  if (!turnstileValid) {
    return { success: false, error: 'Security verification failed. Please try again.' }
  }

  const emailResult = await sendEmail({
    to: siteConfig.email,
    subject: `New Quote Request from ${parsed.data.name}`,
    html: buildQuoteEmailHtml(parsed.data as unknown as Record<string, string>),
    replyTo: parsed.data.email,
  })

  if (!emailResult.success) {
    return { success: false, error: 'Failed to submit quote. Please try again later.' }
  }

  return { success: true }
}

export async function submitNewsletter(prevState: FormState, data: FormData): Promise<FormState> {
  const raw: Record<string, unknown> = {}
  for (const [key, value] of data.entries()) {
    if (typeof value === 'string') raw[key] = value
  }

  const parsed = newsletterSchema.safeParse(raw)
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues.map((e) => e.message).join(', ') }
  }

  const turnstileValid = await verifyTurnstileToken(parsed.data.turnstileToken)
  if (!turnstileValid) {
    return { success: false, error: 'Security verification failed. Please try again.' }
  }

  const emailResult = await sendEmail({
    to: siteConfig.email,
    subject: `New Newsletter Subscription: ${parsed.data.email}`,
    html: `<p>New newsletter subscription:</p><p><strong>Email:</strong> ${parsed.data.email}</p>`,
  })

  if (!emailResult.success) {
    return { success: false, error: 'Failed to subscribe. Please try again later.' }
  }

  return { success: true }
}
