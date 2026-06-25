'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { FileText, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export function FloatingQuote() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setIsVisible(scrollY > 300 && scrollY < docHeight - 500)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null

  return (
    <div
      className={cn(
        'fixed bottom-20 right-4 z-30 lg:bottom-6 transition-all duration-300',
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none',
      )}
    >
      <div className="relative">
        <Link
          href="/request-quote"
          className="flex items-center gap-2 rounded-full bg-primary text-white px-5 py-3 shadow-lg hover:bg-secondary transition-all hover:scale-105"
        >
          <FileText className="size-4" />
          <span className="text-sm font-semibold">Get a Quote</span>
        </Link>
        <button
          onClick={() => setDismissed(true)}
          className="absolute -top-1 -right-1 size-5 rounded-full bg-white border border-border-light flex items-center justify-center shadow-sm"
          aria-label="Dismiss"
        >
          <X className="size-3 text-text-secondary" />
        </button>
      </div>
    </div>
  )
}
