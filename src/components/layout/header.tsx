'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Phone, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { SearchInput } from '@/components/search/search-input'
import { mainNavItems } from '@/data/navigation'
import { siteConfig } from '@/constants/site'
import { MobileDrawer } from './mobile-drawer'

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setOpenDropdown(null)
      setIsMobileOpen(false)
    })
    return () => cancelAnimationFrame(id)
  }, [pathname])

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm'
            : 'bg-white',
        )}
      >
        <div className="border-b border-border-light hidden lg:block">
          <div className="container-max flex items-center justify-between py-1.5 text-xs text-text-secondary">
            <span>{siteConfig.address.street}, {siteConfig.address.area}, {siteConfig.address.city}</span>
            <div className="flex items-center gap-4">
              <a href={`tel:${siteConfig.phone}`} className="hover:text-primary transition-colors flex items-center gap-1">
                <Phone className="size-3" />
                {siteConfig.phoneDisplay}
              </a>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-primary transition-colors">
                {siteConfig.email}
              </a>
              <span className="text-text-secondary/60">{siteConfig.hours}</span>
            </div>
          </div>
        </div>

        <div className="container-max">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <div className="size-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-white font-heading font-bold text-lg">P</span>
              </div>
              <div className="hidden sm:block">
                <span className="font-heading font-bold text-lg text-primary leading-none block">PDH</span>
                <span className="text-caption text-text-secondary leading-none block">Engineering</span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {mainNavItems.map((item) => (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => item.children && setOpenDropdown(item.href)}
                    onMouseLeave={() => setOpenDropdown(null)}
                    onFocus={() => item.children && setOpenDropdown(item.href)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                        setOpenDropdown(null)
                      }
                    }}
                  >
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center gap-1 px-3 py-2 rounded-lg text-nav transition-colors',
                      isActive(item.href)
                        ? 'text-primary font-semibold'
                        : 'text-text-primary hover:text-primary',
                    )}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown
                        className={cn(
                          'size-3.5 transition-transform duration-200',
                          openDropdown === item.href && 'rotate-180',
                        )}
                      />
                    )}
                  </Link>

                  {item.children && openDropdown === item.href && (
                    <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-lg border border-border-light py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            'flex items-start gap-3 px-4 py-3 hover:bg-background-alt transition-colors',
                            isActive(child.href) && 'bg-background-alt',
                          )}
                        >
                          <div className="flex-1 min-w-0">
                            <span
                              className={cn(
                                'block text-sm font-medium',
                                child.highlighted ? 'text-accent-dark' : 'text-text-primary',
                              )}
                            >
                              {child.label}
                            </span>
                            {child.description && (
                              <span className="block text-xs text-text-secondary mt-0.5">
                                {child.description}
                              </span>
                            )}
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="flex items-center gap-1">
              <div className="hidden lg:flex items-center gap-2">
                <Button variant="whatsapp" size="sm" asChild>
                  <a href={`https://wa.me/2348032114496`} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </Button>
                <Button variant="primary" size="sm" asChild>
                  <Link href="/request-quote">Get Quote</Link>
                </Button>
              </div>

              <SearchInput />

              <button
                className="lg:hidden p-2 rounded-lg hover:bg-background-alt transition-colors"
                onClick={() => setIsMobileOpen(true)}
                aria-label="Open navigation menu"
              >
                <Menu className="size-6 text-text-primary" />
              </button>
            </div>
          </div>
        </div>

        <div
          className={cn(
            'hidden lg:flex items-center justify-center gap-1 pb-2',
            'border-t border-border-light pt-2',
          )}
        >
          <span className="text-caption text-accent font-semibold tracking-wider uppercase">
            Schneider Electric Authorized Distributor
          </span>
          <span className="text-caption text-text-secondary/40 mx-2">|</span>
          <span className="text-caption text-text-secondary">DRI Certified</span>
        </div>
      </header>

      <MobileDrawer isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />

      <div className="h-[120px] lg:h-[152px]" />
    </>
  )
}
