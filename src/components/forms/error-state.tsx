import { AlertCircle } from 'lucide-react'

interface ErrorStateProps {
  message?: string
}

export function ErrorState({
  message = 'Something went wrong. Please try again or contact us directly.',
}: ErrorStateProps) {
  return (
    <div className="rounded-xl border border-error/30 bg-error/5 p-8 text-center">
      <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-error/10">
        <AlertCircle className="size-8 text-error" />
      </div>
      <h3 className="text-h3 mb-2">Submission Failed</h3>
      <p className="text-body text-text-secondary">{message}</p>
    </div>
  )
}
