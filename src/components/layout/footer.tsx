import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, Download, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { footerServiceLinks, footerQuickLinks } from '@/data/navigation'
import { siteConfig } from '@/constants/site'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-background-dark text-text-light">
      <div className="container-max py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="size-10 rounded-lg bg-white/20 flex items-center justify-center">
                <span className="text-white font-heading font-bold text-lg">P</span>
              </div>
              <div>
                <span className="font-heading font-bold text-lg text-white block">PDH</span>
                <span className="text-caption text-white/60 block">Engineering</span>
              </div>
            </Link>
            <p className="text-sm text-white/70 mb-4 leading-relaxed">
              {siteConfig.description}
            </p>
            <p className="text-sm text-accent font-semibold">{siteConfig.tagline}</p>
            <div className="flex items-center gap-3 mt-4">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="size-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Facebook"
              >
                <Globe className="size-4" />
              </a>
              {siteConfig.social.linkedin && (
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="size-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                  aria-label="LinkedIn"
                >
                  <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4 uppercase tracking-wider">
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {footerServiceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4 uppercase tracking-wider">
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="size-4 mt-0.5 shrink-0 text-accent" />
                <span>{siteConfig.address.full}</span>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-3 hover:text-accent transition-colors"
                >
                  <Phone className="size-4 shrink-0 text-accent" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 hover:text-accent transition-colors"
                >
                  <Mail className="size-4 shrink-0 text-accent" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="size-4 mt-0.5 shrink-0 text-accent" />
                <span>{siteConfig.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <span className="text-caption text-white/50">Trusted Partner:</span>
              <span className="px-3 py-1.5 rounded-md bg-white/10 text-caption font-medium text-accent border border-accent/30">
                Schneider Electric Distributor
              </span>
              <span className="px-3 py-1.5 rounded-md bg-white/10 text-caption font-medium text-white/80">
                DRI Certified
              </span>
            </div>

            <Button variant="outline" size="sm">
              <Download className="size-4" />
              Download Company Profile
            </Button>
            <p className="text-caption text-white/40 mt-2">Coming soon</p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-caption text-white/50">
          <p>&copy; {currentYear} {siteConfig.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-accent transition-colors">
              Privacy Policy
            </Link>
            <span>/</span>
            <Link href="/terms-of-use" className="hover:text-accent transition-colors">
              Terms of Use
            </Link>
            <span>/</span>
            <Link href="/cookie-policy" className="hover:text-accent transition-colors">
              Cookie Policy
            </Link>
            <span>/</span>
            <Link href="/disclaimer" className="hover:text-accent transition-colors">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
