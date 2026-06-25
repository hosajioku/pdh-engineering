export async function verifyTurnstileToken(token: string | undefined): Promise<boolean> {
  if (!token) {
    console.log('[turnstile] No token provided — skipping verification')
    return true
  }

  const secretKey = process.env.TURNSTILE_SECRET_KEY

  if (!secretKey) {
    console.log('[turnstile] TURNSTILE_SECRET_KEY not set — skipping verification')
    return true
  }

  try {
    const formData = new URLSearchParams()
    formData.append('secret', secretKey)
    formData.append('response', token)

    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: formData,
    })

    const data = await res.json()
    return data.success === true
  } catch (err) {
    console.error('[turnstile] Verification error:', err)
    return true
  }
}
