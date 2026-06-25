export interface ProjectPageData {
  slug: string
  title: string
  category: string
  categorySlug: string
  client: string
  industry: string
  location: string
  duration: string
  summary: string
  description: string
  scope: string[]
  challenges: string[]
  solutions: string[]
  technologies: string[]
  results: string[]
  galleryCount: number
  relatedSlugs: string[]
}

export const projectPages: ProjectPageData[] = [
  {
    slug: 'first-bank-solar',
    title: 'Solar PV Installation — First Bank PLC',
    category: 'Solar Energy',
    categorySlug: 'solar-installations',
    client: 'First Bank PLC',
    industry: 'Banking & Finance',
    location: 'Lagos, Nigeria',
    duration: '6 weeks',
    summary: 'Design and installation of a 150 kW grid-tied solar PV system with battery backup for a major bank branch in Lagos.',
    description: 'First Bank PLC required a reliable, cost-effective power solution for their flagship Lagos branch to reduce reliance on diesel generators and lower operational costs. PDH Engineering designed and installed a 150 kW grid-tied solar PV system with lithium-ion battery storage, providing seamless backup power and significant energy savings.',
    scope: [
      'Site assessment and structural analysis of roof capacity',
      'Design of 150 kW grid-tied solar PV array with 300 kWh battery storage',
      'Supply of high-efficiency monocrystalline panels and string inverters',
      'Installation of roof-mounted solar array and ground-level battery enclosure',
      'Integration with existing generator ATS for hybrid operation',
      'Commissioning, testing, and staff training',
    ],
    challenges: [
      'Limited roof space requiring optimized panel layout for maximum generation',
      'Integration with existing electrical infrastructure without disrupting branch operations',
      'Ensuring seamless transition between solar, battery, and generator power sources',
    ],
    solutions: [
      'Conducted detailed shading analysis and optimized panel orientation to maximize yield within available roof area',
      'Implemented phased installation approach, working after banking hours to avoid operational disruption',
      'Deployed automatic transfer switch (ATS) with intelligent controller for seamless source switching',
    ],
    technologies: [
      'Monocrystalline Solar Panels (550W)',
      'String Inverters with MPPT',
      'Lithium-ion Battery Storage (300 kWh)',
      'Automatic Transfer Switch (ATS)',
      'Remote Monitoring Platform',
      'Energy Management System',
    ],
    results: [
      '65% reduction in monthly electricity costs',
      '80% reduction in diesel generator run time',
      '150 kW peak solar generation capacity',
      '300 kWh battery capacity for nighttime and cloudy-day operations',
      'Projected ROI within 4 years',
      'Carbon emission reduction of 120 tonnes annually',
    ],
    galleryCount: 4,
    relatedSlugs: ['nestle-hybrid-solar', 'eko-towers', 'mtn-ups-upgrade'],
  },
  {
    slug: 'mtn-ups-upgrade',
    title: 'Data Centre UPS Upgrade — MTN Nigeria',
    category: 'Critical Power',
    categorySlug: 'commercial-electrical',
    client: 'MTN Nigeria',
    industry: 'Telecommunications',
    location: 'Lagos, Nigeria',
    duration: '4 weeks',
    summary: 'Replacement and upgrade of N+1 UPS system with Schneider Electric Galaxy VX for a Tier III data centre facility.',
    description: 'MTN Nigeria needed to upgrade aging UPS infrastructure at a critical data centre to improve reliability, efficiency, and capacity. PDH Engineering managed the complete replacement of existing UPS units with Schneider Electric Galaxy VX systems, maintaining N+1 redundancy throughout the transition.',
    scope: [
      'Audit of existing UPS infrastructure and load requirements',
      'Design of N+1 redundant UPS architecture with Schneider Galaxy VX',
      'Supply and installation of 500 kVA UPS modules and battery cabinets',
      'Integration with existing PDUs, switchgear, and monitoring systems',
      'Load testing and commissioning with zero downtime',
      'Training for MTN facilities team on system operation and maintenance',
    ],
    challenges: [
      'Mission-critical data centre environment requiring zero downtime during upgrade',
      'Limited physical space requiring careful equipment layout planning',
      'Integration with legacy monitoring and building management systems',
    ],
    solutions: [
      'Executed a phased swap-out strategy with temporary bypass to maintain continuous power',
      'Designed a compact layout with vertical battery cabinets to optimize floor space',
      'Deployed Schneider EcoStruxure for seamless integration with existing BMS',
    ],
    technologies: [
      'Schneider Electric Galaxy VX UPS',
      'Lithium-ion Battery Cabinets',
      'EcoStruxure IT Monitoring',
      'Static Bypass Switch',
      'Power Distribution Units (PDU)',
      'Environmental Sensors',
    ],
    results: [
      'N+1 redundancy with 99.999% uptime guarantee',
      '15% improvement in UPS efficiency (up to 97% in Eco-mode)',
      'Zero downtime during the entire upgrade process',
      '65% reduction in battery footprint with lithium-ion technology',
      'Real-time remote monitoring and predictive maintenance alerts',
    ],
    galleryCount: 4,
    relatedSlugs: ['dangote-switchgear', 'eko-towers', 'first-bank-solar'],
  },
  {
    slug: 'eko-towers',
    title: 'Electrical Infrastructure — Eko Towers',
    category: 'Electrical Contracting',
    categorySlug: 'commercial-electrical',
    client: 'Eko Towers Development',
    industry: 'Real Estate & Construction',
    location: 'Lagos, Nigeria',
    duration: '5 months',
    summary: 'Complete electrical contracting for a 12-storey commercial building including LV switchgear, distribution, and lighting.',
    description: 'Eko Towers, a 12-storey commercial development, required comprehensive electrical infrastructure for its mixed-use office and retail spaces. PDH Engineering was engaged as the primary electrical contractor, delivering end-to-end services from LV switchgear installation to final lighting and power outlet commissioning.',
    scope: [
      'Design and installation of main LV switchgear and distribution boards',
      'Sub-distribution for all 12 floors including tenant isolation',
      'Complete lighting design and installation (LED throughout)',
      'Power outlet and data point installation for all office spaces',
      'Emergency lighting and exit sign installation',
      'Earthing and lightning protection system',
      'Generator backup and ATS integration',
    ],
    challenges: [
      'Tight construction timeline requiring coordination with multiple contractors',
      'Varying tenant requirements needing flexible distribution design',
      'Ensuring compliance with fire safety regulations for high-rise building',
    ],
    solutions: [
      'Implemented a structured project schedule with weekly coordination meetings',
      'Designed modular sub-distribution with pre-wired tenant isolation units',
      'Installed addressable fire alarm integration and fire-rated cabling throughout',
    ],
    technologies: [
      'LV Switchgear & Distribution Boards',
      'LED Lighting Systems',
      'Automatic Transfer Switch (ATS)',
      'Emergency Lighting Inverters',
      'Lightning Protection System',
      'Busbar Trunking',
    ],
    results: [
      'Project completed on schedule within budget',
      'All 12 floors powered with independent metering and tenant isolation',
      'Energy-efficient LED lighting achieving 40% reduction in lighting load',
      'Full compliance with Lagos State building and fire safety regulations',
      'Seamless generator backup with automatic transfer under 10 seconds',
    ],
    galleryCount: 4,
    relatedSlugs: ['dangote-switchgear', 'first-bank-solar', 'industrial-factory-electrical'],
  },
  {
    slug: 'luth-fire-alarm',
    title: 'Fire Alarm System — Lagos University Teaching Hospital',
    category: 'Fire Alarm',
    categorySlug: 'fire-alarm-installations',
    client: 'Lagos University Teaching Hospital (LUTH)',
    industry: 'Healthcare',
    location: 'Lagos, Nigeria',
    duration: '8 weeks',
    summary: 'Supply and installation of addressable fire alarm system with voice evacuation across a 200-bed hospital wing.',
    description: 'LUTH required a comprehensive fire detection and alarm system for a newly constructed 200-bed hospital wing. PDH Engineering designed and installed an addressable fire alarm system with smoke and heat detection, manual call points, voice evacuation, and integration with the existing building management system.',
    scope: [
      'Design of addressable fire alarm system covering all patient areas, wards, and common spaces',
      'Supply and installation of smoke detectors, heat detectors, and multi-sensor units',
      'Installation of manual call points at all exit routes',
      'Voice evacuation system with pre-recorded and live announcements',
      'Integration with fire suppression and HVAC shutdown systems',
      'Commissioning, testing, and training for hospital staff',
    ],
    challenges: [
      'Critical healthcare environment requiring minimal disruption to patient care',
      'Complex zoning requirements for phased evacuation in a hospital setting',
      'Integration with existing fire suppression and medical gas alarm systems',
    ],
    solutions: [
      'Implemented installation schedule that minimized disruption, working in unoccupied zones first',
      'Designed custom evacuation zones aligned with hospital ward layouts',
      'Engineered integration gateway for communication with existing third-party systems',
    ],
    technologies: [
      'Addressable Fire Alarm Control Panel',
      'Multi-Sensor Detectors (Smoke & Heat)',
      'Manual Call Points',
      'Voice Evacuation System',
      'Fire-rated Cabling',
      'Building Management System Integration',
    ],
    results: [
      'Complete addressable coverage across 200-bed wing with 500+ detection devices',
      'Voice evacuation with zone-specific messaging for phased evacuation',
      'Integration with HVAC smoke control and fire suppression systems',
      'Full compliance with NFPA 72 and local fire safety regulations',
    ],
    galleryCount: 4,
    relatedSlugs: ['eko-towers', 'sheraton-cctv', 'first-bank-solar'],
  },
  {
    slug: 'nestle-hybrid-solar',
    title: 'Hybrid Solar Solution — Nestle Nigeria',
    category: 'Solar Energy',
    categorySlug: 'solar-installations',
    client: 'Nestle Nigeria PLC',
    industry: 'Manufacturing & Industrial',
    location: 'Agbara, Ogun State, Nigeria',
    duration: '10 weeks',
    summary: '1 MW hybrid solar installation with diesel generator integration for a manufacturing facility in Agbara.',
    description: 'Nestle Nigeria sought to reduce energy costs and improve sustainability at their Agbara manufacturing facility. PDH Engineering delivered a 1 MW hybrid solar PV system with battery storage, integrated with existing diesel generators for a complete, reliable power solution.',
    scope: [
      'Comprehensive energy audit and load profiling of manufacturing facility',
      'Design of 1 MW hybrid solar PV system with 500 kWh battery storage',
      'Ground-mounted solar installation on available land adjacent to facility',
      'Integration with existing diesel generators and switchgear',
      'Installation of advanced energy management and monitoring system',
      'Commissioning and performance verification',
    ],
    challenges: [
      'Large-scale integration with existing generator-based power infrastructure',
      'Maintaining production continuity throughout installation period',
      'Designing for harsh industrial environment with dust and high temperatures',
    ],
    solutions: [
      'Installed intelligent hybrid controller that prioritizes solar, then battery, then generator',
      'Executed installation in phases with temporary power maintained at all times',
      'Specified industrial-grade, high-temperature rated components and IP65 enclosures',
    ],
    technologies: [
      'Monocrystalline Bifacial Solar Panels',
      'Central Inverters with Hybrid Capability',
      'Lithium-ion Battery Storage (500 kWh)',
      'Hybrid Controller & Energy Management System',
      'Generator Auto-Start & Synchronization',
      'Industrial-grade Monitoring Platform',
    ],
    results: [
      '1 MW solar capacity generating approximately 1,400 MWh annually',
      '35% reduction in diesel fuel consumption',
      '500 kWh battery storage for peak shaving and night-time operations',
      'Annual carbon emission reduction of 1,000+ tonnes',
      'Projected payback period of 3.5 years',
    ],
    galleryCount: 4,
    relatedSlugs: ['first-bank-solar', 'industrial-factory-electrical', 'dangote-switchgear'],
  },
  {
    slug: 'dangote-switchgear',
    title: 'Schneider Switchgear — Dangote Cement',
    category: 'Schneider Electric',
    categorySlug: 'industrial-installations',
    client: 'Dangote Cement PLC',
    industry: 'Manufacturing & Industrial',
    location: 'Obajana, Kogi State, Nigeria',
    duration: '12 weeks',
    summary: 'Supply and commissioning of Schneider Electric LV switchgear and motor control centres for a cement plant expansion.',
    description: 'Dangote Cement engaged PDH Engineering as the authorized Schneider Electric partner to supply and commission LV switchgear and motor control centres (MCCs) for a major plant expansion. The project required coordination with international engineering teams and tight alignment with the overall plant construction timeline.',
    scope: [
      'Technical specification and sizing of LV switchgear and MCCs',
      'Supply of Schneider Electric LV switchgear panels and MCCs',
      'Factory acceptance testing (FAT) at Schneider factory',
      'Installation supervision and site acceptance testing (SAT)',
      'Commissioning and integration with existing plant electrical systems',
      'Training for plant maintenance team',
    ],
    challenges: [
      'Tight coordination with international EPC contractor and construction schedule',
      'Complex MCC design with VFDs, soft starters, and intelligent motor protection',
      'Logistics delivery to remote plant location with strict timeline',
    ],
    solutions: [
      'Assigned dedicated project manager for daily coordination with EPC contractor',
      'Designed MCCs with Schneider TeSys island technology for compact footprint and advanced protection',
      'Managed logistics with buffer stock and contingency shipping plan',
    ],
    technologies: [
      'Schneider Electric LV Switchgear (PrismaSeT)',
      'Motor Control Centres with TeSys Island',
      'Variable Frequency Drives (VFD)',
      'Soft Starters',
      'EcoStruxure Power Monitoring',
      'Intelligent Protection Relays',
    ],
    results: [
      'All equipment delivered and commissioned on schedule',
      'Advanced motor protection reducing unplanned downtime by 40%',
      'Integration with plant SCADA for remote monitoring and control',
      'Full documentation and training completed for plant team',
    ],
    galleryCount: 4,
    relatedSlugs: ['eko-towers', 'industrial-factory-electrical', 'mtn-ups-upgrade'],
  },
  {
    slug: 'sheraton-cctv',
    title: 'CCTV Installation — Sheraton Hotel',
    category: 'CCTV & Security',
    categorySlug: 'cctv-security',
    client: 'Sheraton Hotel Lagos',
    industry: 'Hospitality',
    location: 'Lagos, Nigeria',
    duration: '5 weeks',
    summary: 'Comprehensive IP-based CCTV system with 150+ cameras, video analytics, and centralized monitoring for a major hotel.',
    description: 'Sheraton Hotel required a complete security surveillance upgrade to cover all public areas, entrances, parking, and back-of-house operations. PDH Engineering designed and deployed a 150+ camera IP-based CCTV system with video analytics, centralized NVR storage, and integration with the existing access control system.',
    scope: [
      'Security assessment and camera placement design for entire property',
      'Supply and installation of 150+ IP cameras (4K, dome, bullet, PTZ)',
      'Network infrastructure design including PoE switches and fiber backbone',
      'Centralized NVR installation with 60-day storage capacity',
      'Video analytics configuration (motion, loitering, line crossing)',
      'Integration with existing access control system',
      'Operator training and documentation',
    ],
    challenges: [
      'Operating hotel environment requiring discreet installation and zero disruption to guests',
      'Large property with diverse areas requiring different camera types and coverage strategies',
      'Integration with legacy access control system from different manufacturer',
    ],
    solutions: [
      'Scheduled installation during low-occupancy periods and used discreet camera housings',
      'Designed zone-specific camera strategy combining 4K overview with PTZ spot monitoring',
      'Deployed ONVIF-compliant integration gateway for cross-manufacturer interoperability',
    ],
    technologies: [
      '4K IP Cameras (Dome, Bullet, PTZ)',
      'Network Video Recorders (NVR)',
      'PoE+ Network Switches',
      'Fiber Optic Backbone',
      'Video Management Software (VMS)',
      'AI Video Analytics Platform',
    ],
    results: [
      'Complete surveillance coverage across 12-acre property with 150+ cameras',
      '60-day HD video retention with motion-based recording optimization',
      'Real-time alerts for loitering, intrusion, and unauthorized area access',
      'Unified security operations from single VMS interface',
    ],
    galleryCount: 3,
    relatedSlugs: ['luth-fire-alarm', 'parkview-smart-home', 'eko-towers'],
  },
  {
    slug: 'parkview-smart-home',
    title: 'Smart Home Automation — Parkview Estate',
    category: 'Smart Home',
    categorySlug: 'smart-home-automation',
    client: 'Private Resident',
    industry: 'Residential',
    location: 'Ikoyi, Lagos, Nigeria',
    duration: '8 weeks',
    summary: 'Complete smart home automation including lighting, climate, security, audio-visual, and voice control for a luxury residence.',
    description: 'A luxury residence in Ikoyi required comprehensive smart home automation to enhance comfort, convenience, security, and energy efficiency. PDH Engineering designed and installed a fully integrated system covering lighting control, climate management, motorized blinds, security integration, whole-home audio, and voice control.',
    scope: [
      'Design of integrated smart home system with KNX backbone',
      'Lighting control with dimming, scenes, and occupancy sensing across all rooms',
      'HVAC control with zone-based temperature management and scheduling',
      'Motorized blinds and curtains with sunlight and schedule-based automation',
      'Security integration with CCTV, doorbell camera, motion sensors, and alarm',
      'Multi-room audio system with centralized source distribution',
      'Voice control setup (Amazon Alexa) and mobile app configuration',
    ],
    challenges: [
      'Luxury finish requirements with zero visible wiring or obtrusive devices',
      'Complex integration of multiple systems from different manufacturers',
      'Homeowner required intuitive, simple interface for daily use',
    ],
    solutions: [
      'Specified in-wall and in-ceiling devices with custom paint-matched covers',
      'Deployed KNX as unified backbone with manufacturer-specific gateways for seamless integration',
      'Designed customizable touch panels and streamlined mobile app with scene-based control',
    ],
    technologies: [
      'KNX Building Automation Protocol',
      'Smart Lighting Controllers & Dimmers',
      'HVAC Zone Controllers',
      'Motorized Blind & Curtain Motors',
      'Multi-room Audio System',
      'Voice Control (Alexa) & Mobile App',
    ],
    results: [
      'Complete home automation with unified control via touch panels, mobile app, and voice',
      '30% reduction in energy consumption through automated lighting and HVAC scheduling',
      'Enhanced security with integrated alerts and remote monitoring',
      'Seamless entertainment experience with whole-home audio',
    ],
    galleryCount: 3,
    relatedSlugs: ['sheraton-cctv', 'eko-towers', 'first-bank-solar'],
  },
  {
    slug: 'industrial-factory-electrical',
    title: 'Industrial Electrical Installation — Manufacturing Plant',
    category: 'Industrial Electrical',
    categorySlug: 'industrial-installations',
    client: 'Confidential Manufacturing Client',
    industry: 'Manufacturing & Industrial',
    location: 'Ogun State, Nigeria',
    duration: '14 weeks',
    summary: 'Complete electrical infrastructure for a new manufacturing plant including HV substation, LV distribution, MCCs, and process control.',
    description: 'A major manufacturing company required complete electrical infrastructure for a new production facility. PDH Engineering delivered end-to-end services from the HV substation through LV distribution, motor control centres, and process control systems, enabling the client to commence production on schedule.',
    scope: [
      'Design and installation of 11 kV/415 V substation with 2 MVA transformer',
      'LV main switchboard and sub-distribution for production, warehouse, and admin areas',
      'Motor Control Centres (MCCs) for production line machinery',
      'Variable Speed Drives (VSDs) for conveyor and pump systems',
      'PLC panel and basic SCADA for process monitoring',
      'Earthing, lightning protection, and cable tray network',
      'Generator integration and automatic transfer switch',
    ],
    challenges: [
      'Aggressive construction timeline requiring parallel work streams',
      'Complex MCC design with 50+ motor starters and VSDs',
      'Coordination with equipment suppliers for proper integration',
    ],
    solutions: [
      'Deployed additional engineering resources and implemented two-shift installation schedule',
      'Used Schneider TeSys island MCC technology for compact, flexible motor control',
      'Established direct communication channels with all equipment suppliers for technical alignment',
    ],
    technologies: [
      '11 kV/415 V Substation & Transformer',
      'LV Switchgear & MCCs',
      'Variable Speed Drives (VSD)',
      'PLC & SCADA Systems',
      'Power Factor Correction',
      'Earthing & Lightning Protection',
    ],
    results: [
      'Complete electrical infrastructure delivered on schedule',
      'Production commenced on target date with zero electrical-related delays',
      'Energy-efficient design with power factor correction saving 15% on electricity costs',
      'Scalable design allowing 30% future capacity expansion',
    ],
    galleryCount: 4,
    relatedSlugs: ['dangote-switchgear', 'eko-towers', 'nestle-hybrid-solar'],
  },
]

export function getProjectBySlug(slug: string): ProjectPageData | undefined {
  return projectPages.find((p) => p.slug === slug)
}

export function getRelatedProjects(slugs: string[]): ProjectPageData[] {
  return projectPages.filter((p) => slugs.includes(p.slug))
}

export function getAllCategories(): { name: string; slug: string; count: number }[] {
  const map = new Map<string, { name: string; slug: string; count: number }>()
  for (const p of projectPages) {
    const existing = map.get(p.categorySlug)
    if (existing) {
      existing.count++
    } else {
      map.set(p.categorySlug, { name: p.category, slug: p.categorySlug, count: 1 })
    }
  }
  return Array.from(map.values())
}
