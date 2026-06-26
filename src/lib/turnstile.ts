export async function verifyTurnstileToken(token: string | undefined): Promise<boolean> {
  if (!token) {
    if (process.env.NODE_ENV !== 'production') {
      console.log('[turnstile] No token provided')
    }
    return false
  }

  const secretKey = process.env.TURNSTILE_SECRET_KEY

  if (!secretKey) {
    if (process.env.NODE_ENV !== 'production') {
      console.log('[turnstile] TURNSTILE_SECRET_KEY not set')
    }
    return false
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
    if (process.env.NODE_ENV !== 'production') {
      console.error('[turnstile] Verification error:', err)
    }
    return false
  }
}
