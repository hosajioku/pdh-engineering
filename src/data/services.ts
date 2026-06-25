import type { ServiceItem } from '@/types/services'

export const services: ServiceItem[] = [
  {
    title: 'Solar Energy',
    description: 'Residential & commercial solar installations — design, supply, and installation of grid-tied, off-grid, and hybrid solar PV systems.',
    href: '/services/solar-energy',
    icon: 'Sun',
  },
  {
    title: 'Inverter & Battery',
    description: 'Reliable power backup solutions with premium inverters and deep-cycle battery banks for homes and businesses.',
    href: '/services/inverter-battery',
    icon: 'BatteryCharging',
  },
  {
    title: 'UPS & Critical Power',
    description: 'Mission-critical UPS systems and power protection for data centres, banks, hospitals, and industrial facilities.',
    href: '/services/ups-critical-power',
    icon: 'Zap',
  },
  {
    title: 'Data Centre Infrastructure',
    description: 'End-to-end data centre power solutions including PDUs, cooling, rack systems, and monitoring.',
    href: '/services/data-centre',
    icon: 'Server',
  },
  {
    title: 'Electrical Contracting',
    description: 'Full-spectrum electrical contracting — residential wiring, commercial installations, and industrial power systems.',
    href: '/services/electrical-contracting',
    icon: 'Cable',
  },
  {
    title: 'Schneider Electric Solutions',
    description: 'Authorized distributor of Schneider Electric products — breakers, switchgear, UPS, and LV/MV equipment.',
    href: '/services/schneider-electric',
    icon: 'Award',
    highlighted: true,
  },
  {
    title: 'Fire Alarm Systems',
    description: 'Detection, alarm, and emergency evacuation systems compliant with international safety standards.',
    href: '/services/fire-alarm',
    icon: 'Flame',
  },
  {
    title: 'HVAC Systems',
    description: 'Heating, ventilation, and air conditioning solutions for commercial and industrial applications.',
    href: '/services/hvac',
    icon: 'Thermometer',
  },
  {
    title: 'Facility Maintenance',
    description: 'Planned and reactive maintenance for electrical, mechanical, and power systems across your facility.',
    href: '/services/facility-maintenance',
    icon: 'Tool',
  },
  {
    title: 'Energy Audit',
    description: 'Comprehensive power assessment and energy optimization studies to reduce cost and improve efficiency.',
    href: '/services/energy-audit',
    icon: 'BarChart3',
  },
]

export const servicesHighlights = services.slice(0, 6)
