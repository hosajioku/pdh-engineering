export interface ProjectItem {
  title: string
  category: string
  description: string
  href: string
}

export const featuredProjects: ProjectItem[] = [
  {
    title: 'Solar PV Installation — First Bank PLC',
    category: 'Solar Energy',
    description: 'Design and installation of a 150 kW grid-tied solar PV system with battery backup for a major bank branch in Lagos.',
    href: '/projects/first-bank-solar',
  },
  {
    title: 'Data Centre UPS Upgrade — MTN Nigeria',
    category: 'Critical Power',
    description: 'Replacement and upgrade of N+1 UPS system with Schneider Electric Galaxy VX for a Tier III data centre facility.',
    href: '/projects/mtn-ups-upgrade',
  },
  {
    title: 'Electrical Infrastructure — Eko Towers',
    category: 'Electrical Contracting',
    description: 'Complete electrical contracting for a 12-storey commercial building including LV switchgear, distribution, and lighting.',
    href: '/projects/eko-towers',
  },
  {
    title: 'Fire Alarm System — Lagos University Teaching Hospital',
    category: 'Fire Alarm',
    description: 'Supply and installation of addressable fire alarm system with voice evacuation across a 200-bed hospital wing.',
    href: '/projects/luth-fire-alarm',
  },
  {
    title: 'Hybrid Solar Solution — Nestle Nigeria',
    category: 'Solar Energy',
    description: '1 MW hybrid solar installation with diesel generator integration for a manufacturing facility in Agbara.',
    href: '/projects/nestle-hybrid-solar',
  },
  {
    title: 'Schneider Switchgear — Dangote Cement',
    category: 'Schneider Electric',
    description: 'Supply and commissioning of Schneider Electric LV switchgear and motor control centres for a cement plant expansion.',
    href: '/projects/dangote-switchgear',
  },
]
