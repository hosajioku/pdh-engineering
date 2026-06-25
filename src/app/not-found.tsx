import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowLeft, Search, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'

export const metadata: Metadata = {
  title: 'Page Not Found',
}

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
      <Container narrow>
        <div className="text-center">
          <p className="text-display-l font-bold text-primary/20 mb-4">404</p>
          <h1 className="text-h1 md:text-display-l mb-4">Page Not Found</h1>
          <p className="text-body-large text-text-secondary mb-8 max-w-md mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
            Let us help you find what you need.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild>
              <Link href="/">
                <ArrowLeft className="size-4" />
                Return Home
              </Link>
            </Button>
            <Button variant="secondary" asChild>
              <Link href="/search">
                <Search className="size-4" />
                Search Site
              </Link>
            </Button>
            <Button variant="whatsapp" asChild>
              <Link href="/request-quote">
                <FileText className="size-4" />
                Request a Quote
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </div>
  )
}
