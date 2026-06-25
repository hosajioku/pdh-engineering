'use server'

import { contactSchema, quoteSchema, newsletterSchema } from '@/lib/validation'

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

  return { success: true }
}
