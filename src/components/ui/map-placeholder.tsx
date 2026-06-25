import { MapPin, ExternalLink } from 'lucide-react'
import { siteConfig } from '@/constants/site'

interface MapPlaceholderProps {
  latitude?: number
  longitude?: number
  zoom?: number
}

export function MapPlaceholder({ latitude, longitude }: MapPlaceholderProps) {
  const address = siteConfig.address
  const query = encodeURIComponent(address.full)
  const mapsUrl = `https://www.google.com/maps/search/${query}`

  return (
    <div className="bg-gradient-to-br from-primary/5 to-secondary/5 h-64 flex items-center justify-center rounded-xl border border-border-light">
      <div className="text-center px-6">
        <MapPin className="size-10 mx-auto mb-3 text-primary" />
        <p className="text-body font-medium text-text-primary">{address.full}</p>
        <p className="text-caption text-text-secondary mt-1">{address.street}, {address.area}</p>
        <p className="text-caption text-text-secondary">{address.city}, {address.state}</p>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 mt-4 text-caption font-medium text-primary hover:text-primary-light transition-colors"
        >
          <ExternalLink className="size-3.5" />
          Open in Google Maps
        </a>
      </div>
    </div>
  )
}
