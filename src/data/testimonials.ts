export interface TestimonialItem {
  quote: string
  author: string
  role: string
  company: string
}

export const testimonials: TestimonialItem[] = [
  {
    quote: 'PDH Engineering delivered our solar installation on time and within budget. Their professionalism and technical expertise were outstanding.',
    author: 'Adebayo O.',
    role: 'Facilities Manager',
    company: 'First Bank PLC',
  },
  {
    quote: 'The UPS upgrade for our data centre was seamless. PDH\'s team minimized downtime and the new system has been rock-solid ever since.',
    author: 'Chidi E.',
    role: 'Head of Infrastructure',
    company: 'MTN Nigeria',
  },
  {
    quote: 'We have partnered with PDH Engineering for multiple projects. Their quality of work and after-sales support are second to none.',
    author: 'Funmi A.',
    role: 'Procurement Director',
    company: 'Nestle Nigeria',
  },
  {
    quote: 'From design to commissioning, PDH demonstrated deep technical knowledge of Schneider products. True experts in their field.',
    author: 'Segun K.',
    role: 'Project Manager',
    company: 'Dangote Cement',
  },
]
