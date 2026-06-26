import Link from 'next/link'
import { Container } from '@/components/ui/container'

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <Container className="text-center">
        <h1 className="text-display-xxl text-primary font-bold">404</h1>
        <h2 className="text-h2 mt-4">Page Not Found</h2>
        <p className="text-body text-text-secondary mt-3 max-w-md mx-auto">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 mt-8 rounded-lg bg-primary px-6 py-3 text-body text-white font-medium hover:bg-primary-light transition-colors"
        >
          Back to Home
        </Link>
      </Container>
    </div>
  )
}
