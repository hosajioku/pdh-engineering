'use client'

import { MessageCircle, Phone, FileText, AlertTriangle } from 'lucide-react'
import { siteConfig } from '@/constants/site'

export function StickyLeadWidgets() {
  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-2">
      <a
        href={`https://wa.me/2348032114496`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center size-12 rounded-full bg-whatsapp text-white shadow-lg hover:brightness-110 transition-all hover:scale-105"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="size-5" />
      </a>

      <a
        href={`tel:${siteConfig.phone}`}
        className="flex items-center justify-center size-12 rounded-full bg-phone text-white shadow-lg hover:brightness-110 transition-all hover:scale-105"
        aria-label="Call now"
      >
        <Phone className="size-5" />
      </a>

      <a
        href="/request-quote"
        className="flex items-center justify-center size-12 rounded-full bg-primary text-white shadow-lg hover:bg-secondary transition-all hover:scale-105"
        aria-label="Request a quote"
      >
        <FileText className="size-5" />
      </a>

      <a
        href="/emergency-support"
        className="flex items-center justify-center size-12 rounded-full bg-error text-white shadow-lg hover:brightness-110 transition-all hover:scale-105"
        aria-label="Emergency support"
      >
        <AlertTriangle className="size-5" />
      </a>
    </div>
  )
}
