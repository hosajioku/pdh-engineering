import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function DownloadBrochure() {
  return (
    <div className="rounded-xl border border-accent/20 bg-accent/5 p-6">
      <div className="flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-dark">
          <Download className="size-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-h4 mb-1">Download Company Profile</h3>
          <p className="text-body text-text-secondary text-sm mb-3">
            Learn more about PDH Engineering — our services, projects, and capabilities in one comprehensive document.
          </p>
          <Button variant="primary" size="sm">
            <Download className="size-4" />
            Download PDF
          </Button>
          <p className="text-caption text-text-secondary/60 mt-2">
            Brochure coming soon — check back shortly.
          </p>
        </div>
      </div>
    </div>
  )
}
