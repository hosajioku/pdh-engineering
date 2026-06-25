'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { X, ChevronDown, Download, Phone, Mail } from 'lucide-react'
import { cn } from '@/lib/utils'
import { mainNavItems } from '@/data/navigation'
import { siteConfig } from '@/constants/site'
import type { NavItem } from '@/types/navigation'

interface MobileDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set())
  const pathname = usePathname()
  const drawerRef = useRef<HTMLDivElement>(null)

  const toggleExpanded = (href: string) => {
    setExpandedItems((prev) => {
      const next = new Set(prev)
      if (next.has(href)) next.delete(href)
      else next.add(href)
      return next
    })
  }

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  useEffect(() => {
    if (!isOpen) return

    const previouslyFocused = document.activeElement as HTMLElement

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a, button, input, [tabindex]:not([tabindex="-1"])',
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
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previouslyFocused?.focus()
    }
  }, [isOpen, onClose])

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <div
        ref={drawerRef}
        className={cn(
          'fixed top-0 left-0 bottom-0 w-[300px] max-w-[85vw] z-50 bg-primary text-white',
          'transform transition-transform duration-300 ease-in-out lg:hidden',
          'overflow-y-auto',
          isOpen ? 'translate-x-0' : '-translate-x-full',
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <Link href="/" className="flex items-center gap-2" onClick={onClose}>
            <div className="size-8 rounded-lg bg-white/20 flex items-center justify-center">
              <span className="text-white font-heading font-bold">P</span>
            </div>
            <div>
              <span className="font-heading font-bold text-sm block">PDH</span>
              <span className="text-caption text-white/70 block">Engineering</span>
            </div>
          </Link>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Close menu"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="p-4 space-y-1" aria-label="Mobile navigation">
          {mainNavItems.map((item) => (
            <div key={item.href}>
              {item.children ? (
                <>
                  <button
                    onClick={() => toggleExpanded(item.href)}
                    className={cn(
                      'flex items-center justify-between w-full px-3 py-3 rounded-lg text-left transition-colors',
                      'text-base font-medium hover:bg-white/10',
                      isActive(item.href) && 'bg-white/10',
                    )}
                    aria-expanded={expandedItems.has(item.href)}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        'size-4 transition-transform duration-200',
                        expandedItems.has(item.href) && 'rotate-180',
                      )}
                    />
                  </button>
                  {expandedItems.has(item.href) && (
                    <div className="ml-4 mt-1 space-y-1 border-l-2 border-white/10 pl-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={onClose}
                          className={cn(
                            'block px-3 py-2.5 rounded-lg text-sm transition-colors hover:bg-white/10',
                            isActive(child.href) && 'bg-white/10 font-medium',
                          )}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    'flex items-center px-3 py-3 rounded-lg text-base font-medium transition-colors hover:bg-white/10',
                    isActive(item.href) && 'bg-white/10',
                  )}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4 space-y-4">
          <div className="flex items-center gap-3 px-3 py-3 rounded-lg bg-white/10 text-sm text-white/60">
            <Download className="size-4" />
            Download Company Profile — Coming Soon
          </div>

          <div className="space-y-2 text-sm text-white/80">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <Phone className="size-4" />
              {siteConfig.phoneDisplay}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <Mail className="size-4" />
              {siteConfig.email}
            </a>
          </div>

          <div className="flex gap-3 pt-2">
            <a
              href={`https://wa.me/2348032114496`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center px-4 py-2.5 rounded-lg bg-whatsapp text-white text-sm font-semibold hover:brightness-110 transition-all"
            >
              WhatsApp
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex-1 text-center px-4 py-2.5 rounded-lg bg-phone text-white text-sm font-semibold hover:brightness-110 transition-all"
            >
              Call Now
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
