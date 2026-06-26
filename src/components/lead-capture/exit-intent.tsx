'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { X, MessageCircle, ArrowRight } from 'lucide-react'

export function ExitIntent() {
  const [show, setShow] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)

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

  useEffect(() => {
    if (!show) return

    const previouslyFocused = document.activeElement as HTMLElement

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShow(false)
        return
      }

      if (e.key === 'Tab' && overlayRef.current) {
        const focusable = overlayRef.current.querySelectorAll<HTMLElement>(
          'a, button, [tabindex]:not([tabindex="-1"])',
        )
        if (focusable.length === 0) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last?.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first?.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    const timer = setTimeout(() => {
      overlayRef.current?.querySelector<HTMLElement>('a, button')?.focus()
    }, 50)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      clearTimeout(timer)
      previouslyFocused?.focus()
    }
  }, [show])

  if (!show) return null

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Before you go"
    >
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
