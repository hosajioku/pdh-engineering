'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { MessageCircle, Phone, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'
import { siteConfig } from '@/constants/site'

export function MobileBottomBar() {
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setIsVisible(currentScrollY < lastScrollY || currentScrollY < 100)
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  return (
    <div
      className={cn(
        'fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-border-light lg:hidden',
        'transition-transform duration-300',
        isVisible ? 'translate-y-0' : 'translate-y-full',
      )}
    >
      <div className="grid grid-cols-3 h-16">
        <a
          href={`https://wa.me/2348032114496`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 text-whatsapp hover:bg-background-alt transition-colors active:bg-background-alt"
        >
          <MessageCircle className="size-5" />
          <span className="text-caption font-medium">WhatsApp</span>
        </a>

        <a
          href={`tel:${siteConfig.phone}`}
          className="flex flex-col items-center justify-center gap-0.5 text-phone hover:bg-background-alt transition-colors active:bg-background-alt"
        >
          <Phone className="size-5" />
          <span className="text-caption font-medium">Call Now</span>
        </a>

        <Link
          href="/request-quote"
          className="flex flex-col items-center justify-center gap-0.5 text-primary hover:bg-background-alt transition-colors active:bg-background-alt"
        >
          <FileText className="size-5" />
          <span className="text-caption font-medium">Get Quote</span>
        </Link>
      </div>
    </div>
  )
}
