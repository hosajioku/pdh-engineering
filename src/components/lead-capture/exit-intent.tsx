'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { X, MessageCircle, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export function ExitIntent() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        timeout = setTimeout(() => setShow(true), 100)
      }
    }

    document.addEventListener('mouseleave', handleMouseLeave)
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave)
      clearTimeout(timeout)
    }
  }, [])

  if (!show) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
        <button
          onClick={() => setShow(false)}
          className="absolute top-4 right-4 p-1 rounded-lg hover:bg-background-alt transition-colors"
          aria-label="Close"
        >
          <X className="size-5 text-text-secondary" />
        </button>

        <div className="text-center">
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <MessageCircle className="size-8" />
          </div>
          <h2 className="text-h2 mb-2">Before You Go...</h2>
          <p className="text-body text-text-secondary mb-6">
            Have a question? Our team is ready to help with your engineering needs.
          </p>
          <div className="space-y-3">
            <Link
              href="/request-quote"
              onClick={() => setShow(false)}
              className="flex items-center justify-center gap-2 w-full rounded-lg bg-primary text-white px-6 py-3 font-semibold hover:bg-secondary transition-colors"
            >
              Get a Free Quote
              <ArrowRight className="size-4" />
            </Link>
            <a
              href="https://wa.me/2348032114496"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setShow(false)}
              className="flex items-center justify-center gap-2 w-full rounded-lg bg-whatsapp text-white px-6 py-3 font-semibold hover:brightness-110 transition-all"
            >
              <MessageCircle className="size-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
