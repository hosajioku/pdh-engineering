export interface MissionVision {
  mission: string
  vision: string
}

export interface CoreValue {
  title: string
  description: string
  icon: string
}

export interface HistoryMilestone {
  year: number
  title: string
  description: string
}

export interface LeadershipMember {
  name: string
  role: string
  bio: string
}

export interface Certification {
  name: string
  description: string
}

export const companyOverview = {
  founded: 2012,
  projectsDelivered: 500,
  partners: 50,
  experience: 14,
  description: `PDH Engineering Limited is a premier Nigerian engineering company specializing in renewable energy, critical power, data centre infrastructure, and electrical contracting. Since our founding in 2012, we have grown from a focused electrical services provider into a comprehensive engineering solutions partner trusted by leading banks, telecom operators, manufacturing firms, and government institutions across Nigeria.`,
  story: `Founded with a vision to bridge the gap in Nigeria's power and infrastructure sector, PDH Engineering started as a small electrical contracting firm in Lagos. Through relentless commitment to quality, continuous investment in technical expertise, and strategic partnerships with global leaders like Schneider Electric, we have delivered over 500 projects and built a reputation for excellence that spans more than a decade.`,
}

export const missionVision: MissionVision = {
  mission: 'To deliver reliable, innovative, and sustainable engineering solutions that power businesses, institutions, and communities across Nigeria and beyond.',
  vision: 'To be the most trusted engineering and infrastructure solutions provider in Africa, recognized for technical excellence, integrity, and lasting impact.',
}

export const coreValues: CoreValue[] = [
  {
    title: 'Integrity',
    description: 'We uphold the highest ethical standards in every engagement, ensuring transparency, honesty, and accountability in all we do.',
    icon: 'Shield',
  },
  {
    title: 'Excellence',
    description: 'We pursue technical perfection through continuous learning, rigorous quality control, and adherence to international best practices.',
    icon: 'Award',
  },
  {
    title: 'Innovation',
    description: 'We embrace emerging technologies and creative problem-solving to deliver forward-thinking solutions that meet evolving client needs.',
    icon: 'Lightbulb',
  },
  {
    title: 'Safety',
    description: 'We prioritize the well-being of our teams, clients, and communities through strict safety protocols and a culture of vigilance.',
    icon: 'Heart',
  },
  {
    title: 'Collaboration',
    description: 'We partner closely with clients, suppliers, and stakeholders to achieve shared goals through open communication and teamwork.',
    icon: 'Handshake',
  },
  {
    title: 'Customer Focus',
    description: 'We place our clients at the centre of everything we do, delivering responsive service and tailored solutions that exceed expectations.',
    icon: 'Users',
  },
]

export const historyMilestones: HistoryMilestone[] = [
  {
    year: 2012,
    title: 'Founded in Lagos',
    description: 'PDH Engineering was established as an electrical contracting firm with a small team of skilled engineers.',
  },
  {
    year: 2014,
    title: 'First Major Bank Contract',
    description: 'Secured and delivered our first large-scale electrical installation for a leading commercial bank branch network.',
  },
  {
    year: 2016,
    title: 'Expansion into Solar Energy',
    description: 'Launched the renewable energy division, completing our first solar PV installation for a corporate client.',
  },
  {
    year: 2018,
    title: 'Schneider Electric Partnership',
    description: 'Became an authorized distributor of Schneider Electric products, expanding our service offering to include switchgear and LV/MV equipment.',
  },
  {
    year: 2020,
    title: '100+ Projects Milestone',
    description: 'Crossed the 100-project mark and expanded into data centre infrastructure and UPS critical power solutions.',
  },
  {
    year: 2022,
    title: '10-Year Anniversary & 500+ Projects',
    description: 'Celebrated a decade of engineering excellence with over 500 projects delivered and a growing team of certified professionals.',
  },
  {
    year: 2024,
    title: 'Industry Recognition & Expansion',
    description: 'Expanded operations to serve clients across multiple Nigerian states, deepening expertise in critical power and data centre infrastructure.',
  },
  {
    year: 2025,
    title: 'Continued Growth & Innovation',
    description: 'Ongoing expansion of service portfolio, investment in team development, and deepening of strategic partnerships.',
  },
]

export const leadershipTeam: LeadershipMember[] = [
  {
    name: 'Engr. Patrick D. Harry',
    role: 'Managing Director',
    bio: 'Founder and visionary leader with over 18 years of experience in electrical engineering, renewable energy, and infrastructure project management.',
  },
  {
    name: 'Engr. [Name — placeholder]',
    role: 'Technical Director',
    bio: 'Leads the technical team with deep expertise in UPS systems, data centre power, and Schneider Electric solutions.',
  },
  {
    name: '[Name — placeholder]',
    role: 'Operations Manager',
    bio: 'Oversees project delivery, logistics, and service operations to ensure timely and quality execution across all engagements.',
  },
]

export const certifications: Certification[] = [
  {
    name: 'Licensed Electrical Contractor',
    description: 'Fully licensed and registered to provide electrical contracting, installation, and maintenance services.',
  },
  {
    name: 'Quality-Compliant Operations',
    description: 'Our processes follow structured quality management practices to ensure consistent, reliable project delivery.',
  },
  {
    name: 'Health & Safety Compliant',
    description: 'Commitment to workplace safety with trained personnel and documented safety procedures on every site.',
  },
]

export const safetyQuality = {
  commitment: 'Safety is not just a policy — it is a core value embedded in every aspect of our operations. We maintain rigorous safety protocols, provide ongoing training to all team members, and conduct regular audits to ensure compliance with industry standards and regulatory requirements.',
  quality: 'Our quality management system ensures that every project — from design through commissioning — meets defined specifications, industry codes, and client expectations. We use only certified materials, employ qualified personnel, and follow documented procedures to deliver consistent, repeatable quality.',
}

export const aboutWhyChoose = [
  {
    title: '14+ Years of Proven Track Record',
    description: '500+ successfully delivered projects across banking, telecoms, manufacturing, healthcare, and government sectors.',
    icon: 'Clock',
  },
  {
    title: 'End-to-End Service Delivery',
    description: 'From initial consultation and design through procurement, installation, commissioning, and ongoing maintenance.',
    icon: 'Settings',
  },
  {
    title: 'Skilled & Certified Team',
    description: 'Our engineers undergo continuous training and hold relevant industry certifications to deliver quality work.',
    icon: 'Award',
  },
  {
    title: 'Safety-First Approach',
    description: 'Every project follows strict safety protocols with trained personnel and documented risk management practices.',
    icon: 'Shield',
  },
  {
    title: 'Client-Centric Approach',
    description: '98% client satisfaction rate with long-term relationships built on trust, transparency, and results.',
    icon: 'Users',
  },
  {
    title: 'Nationwide Coverage',
    description: 'Serving clients across Lagos and multiple Nigerian states with a responsive team and robust logistical capability.',
    icon: 'MapPin',
  },
]
