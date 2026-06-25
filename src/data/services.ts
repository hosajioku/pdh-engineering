import type { ServiceItem } from '@/types/services'

export const services: ServiceItem[] = [
  {
    title: 'Electrical Engineering',
    description: 'Full-spectrum electrical contracting — residential wiring, commercial installations, and industrial power systems.',
    href: '/services/electrical-engineering',
    icon: 'Cable',
  },
  {
    title: 'Solar Energy Systems',
    description: 'Residential & commercial solar installations — design, supply, and installation of grid-tied, off-grid, and hybrid solar PV systems.',
    href: '/services/solar-energy-systems',
    icon: 'Sun',
  },
  {
    title: 'CCTV & Surveillance',
    description: 'Advanced video surveillance systems for security monitoring of commercial, industrial, and residential properties.',
    href: '/services/cctv-surveillance',
    icon: 'Camera',
  },
  {
    title: 'Fire Alarm Systems',
    description: 'Detection, alarm, and emergency evacuation systems compliant with international safety standards.',
    href: '/services/fire-alarm-systems',
    icon: 'Flame',
  },
  {
    title: 'Access Control',
    description: 'Modern access control systems for secure management of entry, exit, and movement within your facility.',
    href: '/services/access-control',
    icon: 'Lock',
  },
  {
    title: 'Smart Home Automation',
    description: 'Intelligent home automation solutions for lighting control, climate management, security, and entertainment.',
    href: '/services/smart-home-automation',
    icon: 'Lightbulb',
  },
  {
    title: 'Industrial Electrical Installation',
    description: 'Heavy-duty electrical installation and power distribution for factories, plants, and industrial facilities.',
    href: '/services/industrial-electrical-installation',
    icon: 'Factory',
  },
  {
    title: 'Maintenance & Support',
    description: 'Planned and reactive maintenance services for electrical, solar, and security systems.',
    href: '/services/maintenance-support',
    icon: 'Wrench',
  },
]

export const servicesHighlights = services.slice(0, 6)
