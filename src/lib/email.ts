import { siteConfig } from '@/constants/site'

interface SendEmailParams {
  to: string | string[]
  subject: string
  html: string
  replyTo?: string
}

export async function sendEmail({ to, subject, html, replyTo }: SendEmailParams) {
  const apiKey = process.env.RESEND_API_KEY

  if (!apiKey) {
    if (process.env.NODE_ENV !== 'production') {
      console.log('[email] RESEND_API_KEY not set. Would have sent:', { to, subject, replyTo })
    }
    return { success: false, error: 'Email service not configured' }
  }

  try {
    const { Resend } = await import('resend')
    const resend = new Resend(apiKey)

    const { data, error } = await resend.emails.send({
      from: `PDH Engineering <${siteConfig.email}>`,
      to: Array.isArray(to) ? to : [to],
      subject,
      html,
      replyTo: replyTo || siteConfig.email,
    })

    if (error) {
      if (process.env.NODE_ENV !== 'production') {
        console.error('[email] Send failed:', error)
      }
      return { success: false, error: error.message }
    }

    return { success: true, data }
  } catch (err) {
    if (process.env.NODE_ENV !== 'production') {
      console.error('[email] Send error:', err)
    }
    return { success: false, error: err instanceof Error ? err.message : 'Unknown email error' }
  }
}

export function buildContactEmailHtml(data: Record<string, string>) {
  return `
    <h2>New Contact Enquiry</h2>
    <table style="border-collapse:collapse;width:100%;max-width:600px;">
      ${Object.entries(data)
        .map(
          ([key, value]) =>
            `<tr><td style="padding:8px;border-bottom:1px solid #eee;font-weight:600;width:140px;">${key}</td><td style="padding:8px;border-bottom:1px solid #eee;">${value}</td></tr>`,
        )
        .join('')}
    </table>
  `
}

export function buildQuoteEmailHtml(data: Record<string, string>) {
  return `
    <h2>New Quote Request</h2>
    <table style="border-collapse:collapse;width:100%;max-width:600px;">
      ${Object.entries(data)
        .map(
          ([key, value]) =>
            `<tr><td style="padding:8px;border-bottom:1px solid #eee;font-weight:600;width:140px;">${key}</td><td style="padding:8px;border-bottom:1px solid #eee;">${value}</td></tr>`,
        )
        .join('')}
    </table>
  `
}
