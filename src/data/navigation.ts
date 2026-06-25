import type { NavItem } from '@/types/navigation'

export const mainNavItems: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '/about',
    children: [
      { label: 'Company Overview', href: '/about', description: 'Who we are and what we stand for' },
      { label: 'Mission & Vision', href: '/about/mission-vision', description: 'Our purpose and direction' },
      { label: 'Core Values', href: '/about/core-values', description: 'The principles that guide us' },
      { label: 'Leadership', href: '/about/leadership', description: 'Meet our management team' },
      { label: 'Company History', href: '/about/history', description: 'Our journey since 2012' },
      { label: 'Certifications', href: '/about/certifications', description: 'Our credentials and partnerships' },
    ],
  },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Solar Energy', href: '/services/solar-energy', description: 'Residential & commercial solar installations' },
      { label: 'Inverter & Battery', href: '/services/inverter-battery', description: 'Power backup solutions for every need' },
      { label: 'UPS & Critical Power', href: '/services/ups-critical-power', description: 'Mission-critical power protection' },
      { label: 'Data Centre Infrastructure', href: '/services/data-centre', description: 'Complete data centre power solutions' },
      { label: 'Electrical Contracting', href: '/services/electrical-contracting', description: 'Residential, commercial & industrial wiring' },
      { label: 'Synchronization Panels', href: '/services/synchronization-panels', description: 'Generator & power system synchronization' },
      { label: 'Fire Alarm Systems', href: '/services/fire-alarm', description: 'Detection, alarm & emergency systems' },
      { label: 'HVAC Systems', href: '/services/hvac', description: 'Heating, ventilation & air conditioning' },
      { label: 'Facility Maintenance', href: '/services/facility-maintenance', description: 'Ongoing maintenance for all systems' },
      { label: 'Energy Audit', href: '/services/energy-audit', description: 'Power assessment & optimization' },
      { label: 'Schneider Electric Solutions', href: '/services/schneider-electric', description: 'Authorized distributor of Schneider products', highlighted: true },
    ],
  },
  { label: 'Projects', href: '/projects' },
  { label: 'Products', href: '/products' },
  {
    label: 'Industries',
    href: '/industries',
    children: [
      { label: 'Banks & Financial', href: '/industries/banking' },
      { label: 'Data Centres', href: '/industries/data-centres' },
      { label: 'Educational Institutions', href: '/industries/education' },
      { label: 'Healthcare Facilities', href: '/industries/healthcare' },
      { label: 'Manufacturing & Industrial', href: '/industries/manufacturing' },
      { label: 'Corporate Offices', href: '/industries/corporate' },
      { label: 'Residential Estates', href: '/industries/residential' },
      { label: 'Churches & Worship Centres', href: '/industries/churches' },
      { label: 'Government Agencies', href: '/industries/government' },
    ],
  },
  {
    label: 'Resources',
    href: '/resources',
    children: [
      { label: 'Blog', href: '/blog', description: 'Industry insights and updates' },
      { label: 'Case Studies', href: '/case-studies', description: 'Real project success stories' },
      { label: 'Downloads', href: '/resources/downloads', description: 'Brochures, datasheets & guides' },
      { label: 'FAQs', href: '/faqs', description: 'Frequently asked questions' },
      { label: 'Calculators', href: '/resources/calculators', description: 'Solar, UPS & load calculators' },
    ],
  },
  { label: 'Brands', href: '/brands' },
  { label: 'Contact', href: '/contact' },
]

export const footerServiceLinks: NavItem[] = [
  { label: 'Solar Energy Solutions', href: '/services/solar-energy' },
  { label: 'UPS & Critical Power', href: '/services/ups-critical-power' },
  { label: 'Electrical Contracting', href: '/services/electrical-contracting' },
  { label: 'Data Centre Infrastructure', href: '/services/data-centre' },
  { label: 'Fire Alarm Systems', href: '/services/fire-alarm' },
  { label: 'HVAC Systems', href: '/services/hvac' },
  { label: 'Facility Maintenance', href: '/services/facility-maintenance' },
  { label: 'Schneider Electric Solutions', href: '/services/schneider-electric' },
]

export const footerQuickLinks: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Products', href: '/products' },
  { label: 'Industries', href: '/industries' },
  { label: 'Brands', href: '/brands' },
  { label: 'Blog', href: '/blog' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Resources', href: '/resources' },
  { label: 'Careers', href: '/careers' },
  { label: 'FAQs', href: '/faqs' },
]
