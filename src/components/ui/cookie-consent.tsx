'use client'

import { useState } from 'react'
import Link from 'next/link'

export function CookieConsent() {
  const [show, setShow] = useState(() => {
    if (typeof window !== 'undefined') {
      return !localStorage.getItem('cookie-consent')
    }
    return false
  })

  const accept = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setShow(false)
  }

  const decline = () => {
    localStorage.setItem('cookie-consent', 'declined')
    setShow(false)
  }

  if (!show) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-border-light shadow-lg p-4">
      <div className="container-max flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <p className="text-body text-text-secondary flex-1">
          We use essential and analytics cookies to improve your experience. By continuing, you agree to our{' '}
          <Link href="/cookie-policy" className="text-primary underline hover:no-underline">
            Cookie Policy
          </Link>
          {' '}and{' '}
          <Link href="/privacy-policy" className="text-primary underline hover:no-underline">
            Privacy Policy
          </Link>.
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={decline}
            className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
          >
            Decline
          </button>
          <button
            onClick={accept}
            className="px-5 py-2 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-secondary transition-colors"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  )
}
