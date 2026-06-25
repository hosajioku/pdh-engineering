'use client'

import { MapPin } from 'lucide-react'
import { siteConfig } from '@/constants/site'

interface MapPlaceholderProps {
  latitude?: number
  longitude?: number
  zoom?: number
}

export function MapPlaceholder({ latitude, longitude, zoom = 15 }: MapPlaceholderProps) {
  if (latitude && longitude) {
    const src = `https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAPS_API_KEY&q=${latitude},${longitude}&zoom=${zoom}`
    return (
      <iframe
        title={`${siteConfig.name} office location`}
        src={src}
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: '256px' }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    )
  }

  return (
    <div className="bg-gradient-to-br from-primary/5 to-secondary/5 h-64 flex items-center justify-center">
      <div className="text-center">
        <MapPin className="size-10 mx-auto mb-3 text-primary/40" />
        <p className="text-body font-medium text-text-primary">{siteConfig.address.full}</p>
        <p className="text-caption text-text-secondary mt-1">Google Maps — set latitude and longitude to enable</p>
      </div>
    </div>
  )
}
