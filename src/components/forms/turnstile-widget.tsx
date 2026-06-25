'use client'

import { useEffect, useRef, useCallback } from 'react'

interface TurnstileWidgetProps {
  onToken: (token: string) => void
}

declare global {
  interface Window {
    turnstile?: {
      render: (container: string | HTMLElement, options: Record<string, unknown>) => string
      reset: (widgetId: string) => void
    }
  }
}

export function TurnstileWidget({ onToken }: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const widgetIdRef = useRef<string | null>(null)
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

  const callback = useCallback(
    (token: string) => {
      onToken(token)
    },
    [onToken],
  )

  useEffect(() => {
    if (!siteKey || !containerRef.current) return

    const script = document.createElement('script')
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js'
    script.async = true
    script.defer = true
    script.onload = () => {
      if (window.turnstile && containerRef.current) {
        const id = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          callback,
        })
        widgetIdRef.current = id
      }
    }
    document.head.appendChild(script)

    return () => {
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.reset(widgetIdRef.current)
      }
    }
  }, [siteKey, callback])

  if (!siteKey) return null

  return <div ref={containerRef} className="mb-4" />
}
