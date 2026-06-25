import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  company: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  preferredContact: z.enum(['email', 'phone', 'whatsapp']).default('email'),
  turnstileToken: z.string().optional(),
})

export const quoteSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  company: z.string().optional(),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  service: z.string().min(1, 'Please select a service'),
  projectLocation: z.string().min(2, 'Please enter your project location'),
  budgetRange: z.string().optional(),
  timeline: z.string().optional(),
  projectDescription: z.string().min(10, 'Please describe your project in at least 10 characters'),
  preferredContact: z.enum(['email', 'phone', 'whatsapp']).default('email'),
  turnstileToken: z.string().optional(),
})

export const newsletterSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  turnstileToken: z.string().optional(),
})

export type ContactFormData = z.infer<typeof contactSchema>
export type QuoteFormData = z.infer<typeof quoteSchema>
export type NewsletterFormData = z.infer<typeof newsletterSchema>
