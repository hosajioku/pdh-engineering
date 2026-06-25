import type { NavItem } from '@/types/navigation'

export const mainNavItems: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '/about',
    children: [
      { label: 'Company Overview', href: '/about#overview', description: 'Who we are and what we stand for' },
      { label: 'Mission & Vision', href: '/about#mission-vision', description: 'Our purpose and direction' },
      { label: 'Core Values', href: '/about#core-values', description: 'The principles that guide us' },
      { label: 'Leadership', href: '/about#leadership', description: 'Meet our management team' },
      { label: 'Company History', href: '/about#history', description: 'Our journey since 2012' },
      { label: 'Certifications', href: '/about#certifications', description: 'Our credentials and partnerships' },
    ],
  },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Electrical Engineering', href: '/services/electrical-engineering', description: 'Residential, commercial & industrial electrical contracting' },
      { label: 'Solar Energy Systems', href: '/services/solar-energy-systems', description: 'Residential & commercial solar installations' },
      { label: 'CCTV & Surveillance', href: '/services/cctv-surveillance', description: 'Advanced video surveillance systems' },
      { label: 'Fire Alarm Systems', href: '/services/fire-alarm-systems', description: 'Detection, alarm & emergency systems' },
      { label: 'Access Control', href: '/services/access-control', description: 'Secure entry & access management' },
      { label: 'Smart Home Automation', href: '/services/smart-home-automation', description: 'Intelligent home & building automation' },
      { label: 'Industrial Electrical Installation', href: '/services/industrial-electrical-installation', description: 'Heavy-duty industrial power systems' },
      { label: 'Maintenance & Support', href: '/services/maintenance-support', description: 'Ongoing maintenance for all systems' },
    ],
  },
  { label: 'Projects', href: '/projects' },
  { label: 'Products', href: '/products' },
  { label: 'Contact', href: '/contact' },
]

export const footerServiceLinks: NavItem[] = [
  { label: 'Electrical Engineering', href: '/services/electrical-engineering' },
  { label: 'Solar Energy Systems', href: '/services/solar-energy-systems' },
  { label: 'CCTV & Surveillance', href: '/services/cctv-surveillance' },
  { label: 'Fire Alarm Systems', href: '/services/fire-alarm-systems' },
  { label: 'Access Control', href: '/services/access-control' },
  { label: 'Smart Home Automation', href: '/services/smart-home-automation' },
  { label: 'Industrial Electrical Installation', href: '/services/industrial-electrical-installation' },
  { label: 'Maintenance & Support', href: '/services/maintenance-support' },
]

export const footerQuickLinks: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Products', href: '/products' },
  { label: 'Calculators', href: '/calculators' },
  { label: 'Contact', href: '/contact' },
]
