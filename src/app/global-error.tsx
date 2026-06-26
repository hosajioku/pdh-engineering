'use client'

export default function GlobalError({
  error: _error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  void _error
  return (
    <html>
      <body>
        <div className="min-h-screen flex items-center justify-center px-4">
          <div className="text-center max-w-md">
            <h1 className="text-display-xxl text-primary font-bold">500</h1>
            <h2 className="text-h2 mt-4">Something Went Wrong</h2>
            <p className="text-body text-text-secondary mt-3">
              An unexpected error occurred. Please try again later.
            </p>
            <button
              onClick={reset}
              className="inline-flex items-center gap-2 mt-8 rounded-lg bg-primary px-6 py-3 text-body text-white font-medium hover:bg-primary-light transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}
