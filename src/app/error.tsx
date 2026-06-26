'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { AlertTriangle, RefreshCw, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
      <Container narrow>
        <div className="text-center">
          <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-error/10">
            <AlertTriangle className="size-8 text-error" />
          </div>
          <h1 className="text-h1 md:text-display-l mb-4">Something Went Wrong</h1>
          <p className="text-body-large text-text-secondary mb-8 max-w-md mx-auto">
            An unexpected error occurred. Our team has been notified. Please try again
            or return to the homepage.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button onClick={reset}>
              <RefreshCw className="size-4" />
              Try Again
            </Button>
            <Button variant="secondary" asChild>
              <Link href="/">
                <ArrowLeft className="size-4" />
                Return Home
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </div>
  )
}
