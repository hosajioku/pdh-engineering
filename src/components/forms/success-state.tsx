import { CheckCircle2 } from 'lucide-react'

interface SuccessStateProps {
  title?: string
  message?: string
}

export function SuccessState({
  title = 'Message Sent Successfully!',
  message = 'Thank you for reaching out. Our team will get back to you within 24 hours.',
}: SuccessStateProps) {
  return (
    <div className="rounded-xl border border-success/30 bg-success/5 p-8 text-center">
      <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-success/10">
        <CheckCircle2 className="size-8 text-success" />
      </div>
      <h3 className="text-h3 mb-2">{title}</h3>
      <p className="text-body text-text-secondary">{message}</p>
    </div>
  )
}
