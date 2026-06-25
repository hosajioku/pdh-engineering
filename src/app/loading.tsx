import { Loader2 } from 'lucide-react'

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <Loader2 className="size-8 animate-spin text-primary mx-auto" />
        <p className="mt-3 text-body text-text-secondary">Loading...</p>
      </div>
    </div>
  )
}
