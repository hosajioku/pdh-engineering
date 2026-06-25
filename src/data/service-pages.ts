export interface ServicePageData {
  slug: string
  title: string
  shortDescription: string
  description: string
  icon: string
  overview: string
  features: { title: string; description: string }[]
  benefits: { title: string; description: string }[]
  process: { step: number; title: string; description: string }[]
  technologies: string[]
  faqs: { question: string; answer: string }[]
  relatedSlugs: string[]
}

export const servicePages: ServicePageData[] = [
  {
    slug: 'electrical-engineering',
    title: 'Electrical Engineering',
    shortDescription: 'Comprehensive electrical design, installation, and maintenance services for residential, commercial, and industrial projects.',
    description: 'From initial design and load analysis to full installation and commissioning, our electrical engineering team delivers safe, code-compliant, and efficient electrical systems for buildings and facilities of all scales.',
    icon: 'Cable',
    overview: 'Our electrical engineering division provides end-to-end services covering everything from residential wiring to complex industrial power distribution. We design and install LV switchgear, distribution boards, lighting systems, and backup power integration. Every installation follows Nigerian electrical codes and international safety standards, with rigorous testing and documentation at every stage.',
    features: [
      {
        title: 'Load Analysis & Design',
        description: 'Comprehensive load calculations and system design to ensure optimal capacity, safety, and future scalability.',
      },
      {
        title: 'LV Switchgear & Distribution',
        description: 'Supply and installation of low-voltage switchgear, distribution boards, MCCs, and panel boards from leading manufacturers.',
      },
      {
        title: 'Wiring & Cabling',
        description: 'Professional wiring and cabling for residential, commercial, and industrial applications using certified materials.',
      },
      {
        title: 'Lighting Design & Installation',
        description: 'Energy-efficient interior and exterior lighting solutions including LED retrofits, emergency lighting, and smart controls.',
      },
      {
        title: 'Backup Power Integration',
        description: 'Seamless integration of generators, UPS systems, and automatic transfer switches for reliable backup power.',
      },
      {
        title: 'Inspection & Testing',
        description: 'Thorough inspection, testing, and commissioning of all electrical installations with detailed documentation.',
      },
    ],
    benefits: [
      {
        title: 'Safety & Compliance',
        description: 'All installations comply with Nigerian electrical codes, regulatory requirements, and international safety standards.',
      },
      {
        title: 'Energy Efficiency',
        description: 'Optimized designs reduce energy consumption, lower operational costs, and minimize environmental impact.',
      },
      {
        title: 'Reliable Performance',
        description: 'High-quality components and professional installation ensure long-term reliability and minimal downtime.',
      },
      {
        title: 'Scalable Solutions',
        description: 'Systems designed with future expansion in mind, allowing easy upgrades as your needs grow.',
      },
    ],
    process: [
      { step: 1, title: 'Consultation & Assessment', description: 'We visit your site, assess your requirements, and review existing electrical infrastructure to understand your needs.' },
      { step: 2, title: 'System Design', description: 'Our engineers create detailed schematics, load schedules, and equipment specifications tailored to your project.' },
      { step: 3, title: 'Installation', description: 'Certified technicians carry out the installation following approved designs, codes, and safety protocols.' },
      { step: 4, title: 'Testing & Commissioning', description: 'Every circuit and component is tested, and the system is commissioned to ensure everything performs as specified.' },
      { step: 5, title: 'Handover & Support', description: 'We provide as-built documentation, user training, and ongoing maintenance support.' },
    ],
    technologies: [
      'LV Switchgear & Panel Boards',
      'Distribution Boards & MCCs',
      'Automated Transfer Switches (ATS)',
      'Surge Protection Devices (SPD)',
      'Energy Management Systems',
      'Busbar Trunking Systems',
    ],
    faqs: [
      { question: 'What types of electrical projects do you handle?', answer: 'We handle residential, commercial, and industrial electrical projects including new installations, upgrades, renovations, and maintenance.' },
      { question: 'Do you provide electrical design and consulting?', answer: 'Yes, we offer full electrical design services including load analysis, schematics, and equipment specification.' },
      { question: 'How long does a typical installation take?', answer: 'Timeline depends on the project scope. A residential rewiring may take 2\u20135 days, while a commercial installation can take several weeks.' },
    ],
    relatedSlugs: ['solar-energy-systems', 'industrial-electrical-installation', 'maintenance-support'],
  },
  {
    slug: 'solar-energy-systems',
    title: 'Solar Energy Systems',
    shortDescription: 'Professional solar PV design, supply, and installation for residential, commercial, and industrial applications.',
    description: 'We design and install grid-tied, off-grid, and hybrid solar energy systems using high-efficiency panels and premium components from trusted global manufacturers.',
    icon: 'Sun',
    overview: 'Our solar energy division delivers turnkey solar solutions — from rooftop residential systems to large-scale commercial and industrial installations. We handle everything: site assessment, system design, equipment procurement, installation, commissioning, and ongoing maintenance. Whether you need to reduce electricity bills or achieve energy independence, our team designs a system that matches your load profile, budget, and sustainability goals.',
    features: [
      {
        title: 'Grid-Tied Systems',
        description: 'Solar systems connected to the utility grid, allowing you to reduce bills through net metering and sell excess power.',
      },
      {
        title: 'Off-Grid Systems',
        description: 'Complete standalone solar systems with battery storage for locations without reliable grid access.',
      },
      {
        title: 'Hybrid Systems',
        description: 'Flexible systems combining solar, battery storage, and generator backup for maximum reliability and savings.',
      },
      {
        title: 'Commercial & Industrial Solar',
        description: 'Large-scale rooftop and ground-mounted solar installations for factories, warehouses, and commercial buildings.',
      },
      {
        title: 'Solar Water Pumping',
        description: 'Solar-powered water pumping solutions for agriculture, irrigation, and community water supply.',
      },
      {
        title: 'System Monitoring',
        description: 'Remote monitoring platforms that track generation, consumption, and system health in real time.',
      },
    ],
    benefits: [
      {
        title: 'Lower Electricity Bills',
        description: 'Generate your own power and significantly reduce monthly energy costs.',
      },
      {
        title: 'Energy Independence',
        description: 'Reduce reliance on the grid and protect your operations from power outages and fluctuating tariffs.',
      },
      {
        title: 'Environmental Impact',
        description: 'Reduce your carbon footprint and contribute to Nigeria\'s renewable energy transition.',
      },
      {
        title: 'Long-Term Investment',
        description: 'Solar systems deliver returns for 20+ years with minimal maintenance and government incentive eligibility.',
      },
    ],
    process: [
      { step: 1, title: 'Site Assessment', description: 'Our engineers visit your site to evaluate roof condition, orientation, shading, and structural integrity.' },
      { step: 2, title: 'System Design', description: 'We design a customized system with panel layout, inverter selection, battery sizing, and energy yield estimates.' },
      { step: 3, title: 'Equipment Procurement', description: 'We source high-quality panels, inverters, batteries, and mounting structures from trusted suppliers.' },
      { step: 4, title: 'Installation', description: 'Certified installers mount panels, install inverters and batteries, and run all electrical connections.' },
      { step: 5, title: 'Commissioning & Monitoring', description: 'The system is tested, commissioned, and connected to the monitoring platform for ongoing performance tracking.' },
    ],
    technologies: [
      'Monocrystalline & Polycrystalline Panels',
      'String & Micro Inverters',
      'Lithium-ion & Lead-acid Batteries',
      'MPPT Charge Controllers',
      'Remote Monitoring Platforms',
      'Mounting Structures & Tracking Systems',
    ],
    faqs: [
      { question: 'How much can I save with solar?', answer: 'Savings depend on your energy consumption, system size, and tariff. Most clients reduce their electricity bills by 50\u201380%.' },
      { question: 'How long does solar installation take?', answer: 'A typical residential installation takes 3\u20137 days. Commercial installations may take 2\u20136 weeks depending on scale.' },
      { question: 'What maintenance is required?', answer: 'Solar systems require minimal maintenance — periodic panel cleaning and annual system checks are usually sufficient.' },
      { question: 'Do you provide battery storage?', answer: 'Yes, we design and install battery storage solutions for both off-grid and hybrid systems.' },
    ],
    relatedSlugs: ['electrical-engineering', 'industrial-electrical-installation', 'maintenance-support'],
  },
  {
    slug: 'cctv-surveillance',
    title: 'CCTV & Surveillance',
    shortDescription: 'Advanced video surveillance systems for security monitoring of commercial, industrial, and residential properties.',
    description: 'We design and install IP-based CCTV systems with high-resolution cameras, intelligent video analytics, and remote monitoring capabilities.',
    icon: 'Camera',
    overview: 'Our security solutions division provides end-to-end CCTV and surveillance systems tailored to your security requirements. From small retail setups to large-scale enterprise deployments with hundreds of cameras, we design systems that deliver clear footage, intelligent alerts, and reliable 24/7 recording. All systems are built on IP network infrastructure for scalability, remote access, and integration with other security systems.',
    features: [
      {
        title: 'HD & 4K IP Cameras',
        description: 'High-resolution cameras with excellent low-light performance for clear footage day and night.',
      },
      {
        title: 'Network Video Recorders (NVR)',
        description: 'Powerful NVRs with ample storage, intelligent search, and remote access capabilities.',
      },
      {
        title: 'Remote Monitoring',
        description: 'View live and recorded footage from anywhere via smartphone, tablet, or desktop applications.',
      },
      {
        title: 'Video Analytics',
        description: 'AI-powered analytics including motion detection, people counting, license plate recognition, and intrusion alerts.',
      },
      {
        title: 'Integration with Access Control',
        description: 'Seamless integration with access control systems for unified security management.',
      },
      {
        title: 'Site Survey & Design',
        description: 'Thorough site survey to determine optimal camera placement, coverage, and system architecture.',
      },
    ],
    benefits: [
      {
        title: 'Crime Deterrence',
        description: 'Visible cameras significantly reduce the risk of theft, vandalism, and unauthorized access.',
      },
      {
        title: '24/7 Monitoring',
        description: 'Round-the-clock surveillance with motion-triggered alerts and reliable recording.',
      },
      {
        title: 'Remote Access',
        description: 'Check your property anytime from anywhere with secure remote viewing on your mobile device.',
      },
      {
        title: 'Evidence & Compliance',
        description: 'High-quality recordings provide valuable evidence for investigations and regulatory compliance.',
      },
    ],
    process: [
      { step: 1, title: 'Security Assessment', description: 'We evaluate your property, identify vulnerabilities, and understand your security objectives.' },
      { step: 2, title: 'System Design', description: 'We design a system with optimal camera types, placements, recording capacity, and network architecture.' },
      { step: 3, title: 'Installation', description: 'Our technicians install cameras, run cabling, configure NVRs, and set up network connectivity.' },
      { step: 4, title: 'Configuration & Training', description: 'We configure motion zones, alerts, remote access, and train your team on system operation.' },
    ],
    technologies: [
      'IP & HD-TVI Cameras',
      'Network Video Recorders (NVR)',
      'Power over Ethernet (PoE)',
      'Video Management Software (VMS)',
      'AI Video Analytics',
      'Fiber Optic Transmission',
    ],
    faqs: [
      { question: 'Can I view my cameras on my phone?', answer: 'Yes, all our systems support remote viewing on smartphones and tablets via dedicated apps.' },
      { question: 'How long is footage stored?', answer: 'Storage duration depends on the number of cameras, resolution, and hard drive capacity. Typically 14\u201330 days.' },
      { question: 'Do you offer night vision cameras?', answer: 'Yes, we supply cameras with infrared (IR) or starlight technology for clear footage in complete darkness.' },
    ],
    relatedSlugs: ['access-control', 'fire-alarm-systems', 'smart-home-automation'],
  },
  {
    slug: 'fire-alarm-systems',
    title: 'Fire Alarm Systems',
    shortDescription: 'Comprehensive fire detection, alarm, and emergency evacuation systems for commercial and industrial facilities.',
    description: 'We supply, install, and maintain fire alarm systems including conventional and addressable detection, voice evacuation, and integration with suppression systems.',
    icon: 'Flame',
    overview: 'Our fire safety division delivers complete fire alarm solutions that protect lives and property. We design systems that comply with local fire safety regulations and international standards, incorporating advanced detection technologies, clear notification devices, and reliable control panels. From small offices to large industrial complexes, our systems provide early warning and facilitate safe evacuation.',
    features: [
      {
        title: 'Conventional Systems',
        description: 'Cost-effective fire alarm systems ideal for smaller buildings with zone-based detection and notification.',
      },
      {
        title: 'Addressable Systems',
        description: 'Intelligent addressable systems that identify the exact location of each activated device for faster response.',
      },
      {
        title: 'Smoke & Heat Detection',
        description: 'Ionization, photoelectric, and heat detectors for reliable fire detection across different environments.',
      },
      {
        title: 'Voice Evacuation',
        description: 'Clear voice messaging systems that guide occupants to safety during an emergency.',
      },
      {
        title: 'Emergency Lighting',
        description: 'Battery-backed emergency lighting and exit signs for safe evacuation during power failure.',
      },
      {
        title: 'Integration with Suppression',
        description: 'Integration with sprinkler systems, gas suppression, and fire extinguishing systems for coordinated response.',
      },
    ],
    benefits: [
      {
        title: 'Life Safety',
        description: 'Early detection and clear notification give occupants valuable time to evacuate safely.',
      },
      {
        title: 'Property Protection',
        description: 'Rapid detection and alerting minimize fire damage and reduce business interruption.',
      },
      {
        title: 'Regulatory Compliance',
        description: 'Systems designed to meet local fire safety codes, insurance requirements, and industry standards.',
      },
      {
        title: 'Peace of Mind',
        description: '24/7 monitoring and regular maintenance ensure your system is always ready to respond.',
      },
    ],
    process: [
      { step: 1, title: 'Fire Risk Assessment', description: 'We assess your facility to identify fire risks, occupancy types, and regulatory requirements.' },
      { step: 2, title: 'System Design', description: 'We design a detection and notification system tailored to your building layout and risk profile.' },
      { step: 3, title: 'Installation', description: 'Our certified technicians install detectors, sounders, panels, and all associated equipment.' },
      { step: 4, title: 'Testing & Commissioning', description: 'The system is thoroughly tested, commissioned, and handed over with full documentation.' },
    ],
    technologies: [
      'Conventional & Addressable Panels',
      'Ionization & Photoelectric Detectors',
      'Heat & Multi-Sensor Detectors',
      'Manual Call Points',
      'Voice Evacuation Systems',
      'Emergency Lighting & Exit Signs',
    ],
    faqs: [
      { question: 'What is the difference between conventional and addressable systems?', answer: 'Conventional systems divide a building into zones, while addressable systems pinpoint the exact device that triggered the alarm, enabling faster response.' },
      { question: 'How often should fire alarms be tested?', answer: 'We recommend weekly visual inspections, monthly testing, and annual professional maintenance as required by regulations.' },
      { question: 'Do you integrate with existing fire suppression systems?', answer: 'Yes, we design systems that integrate with sprinklers, gas suppression, and other fire extinguishing systems.' },
    ],
    relatedSlugs: ['electrical-engineering', 'cctv-surveillance', 'maintenance-support'],
  },
  {
    slug: 'access-control',
    title: 'Access Control',
    shortDescription: 'Modern access control systems for secure management of entry, exit, and movement within your facility.',
    description: 'We design and install biometric, card-based, and mobile access control systems that integrate with your overall security infrastructure.',
    icon: 'Lock',
    overview: 'Our access control solutions give you complete command over who enters your facility, when, and where. From single-door systems for small offices to enterprise-grade networked solutions for multi-building campuses, we design systems that balance security with convenience. Integration with CCTV, intercom, and time attendance systems provides a unified security ecosystem.',
    features: [
      {
        title: 'Biometric Access',
        description: 'Fingerprint, facial recognition, and Iris scanners for high-security areas requiring positive identification.',
      },
      {
        title: 'Card & Fob Readers',
        description: 'Contactless smart card and key fob readers for convenient, secure day-to-day access.',
      },
      {
        title: 'Mobile Access',
        description: 'Smartphone-based access using Bluetooth or NFC — issue and revoke credentials instantly.',
      },
      {
        title: 'Centralized Management',
        description: 'Web-based software for managing users, access rights, schedules, and audit trails from one interface.',
      },
      {
        title: 'Integration with CCTV',
        description: 'Automatic camera call-up and recording integration when access events occur.',
      },
      {
        title: 'Time & Attendance',
        description: 'Integrated time tracking for workforce management, reporting, and payroll integration.',
      },
    ],
    benefits: [
      {
        title: 'Enhanced Security',
        description: 'Prevent unauthorized entry and maintain a complete record of who enters and exits your facility.',
      },
      {
        title: 'Audit Trail',
        description: 'Detailed logs of all access events for compliance, investigations, and operational analysis.',
      },
      {
        title: 'Flexible Access Management',
        description: 'Easily grant, modify, or revoke access permissions remotely without changing physical locks.',
      },
      {
        title: 'Scalability',
        description: 'Start with a single door and expand to hundreds of access points as your organization grows.',
      },
    ],
    process: [
      { step: 1, title: 'Security Audit', description: 'We assess your facility layout, security requirements, and identify access control points.' },
      { step: 2, title: 'System Design', description: 'We design an access control architecture with appropriate reader types, controllers, and software.' },
      { step: 3, title: 'Installation', description: 'Our team installs door hardware, readers, controllers, cabling, and management software.' },
      { step: 4, title: 'Configuration & Training', description: 'We configure access rules, user databases, and train your administrators on system management.' },
    ],
    technologies: [
      'Biometric Readers (Fingerprint, Face, Iris)',
      'Smart Card & Fob Readers',
      'Magnetic & Electric Strikes',
      'Networked Door Controllers',
      'Access Management Software',
      'Intercom & Video Doorbell Integration',
    ],
    faqs: [
      { question: 'Can access control integrate with our existing CCTV system?', answer: 'Yes, our systems integrate with most major CCTV platforms for event-triggered recording and verification.' },
      { question: 'Can I manage access remotely?', answer: 'Yes, our cloud-based management platforms allow you to manage users and permissions from anywhere with an internet connection.' },
    ],
    relatedSlugs: ['cctv-surveillance', 'smart-home-automation', 'fire-alarm-systems'],
  },
  {
    slug: 'smart-home-automation',
    title: 'Smart Home Automation',
    shortDescription: 'Intelligent home automation solutions for lighting control, climate management, security, and entertainment.',
    description: 'Transform your home with integrated automation that puts lighting, temperature, security, and entertainment at your fingertips.',
    icon: 'Lightbulb',
    overview: 'Our smart home division brings the future of living to your doorstep. We design and install comprehensive automation systems that integrate lighting, climate control, security, audio-visual, and energy management into a single intuitive platform. Control everything from your smartphone, tablet, voice assistant, or wall-mounted touch panels. Our systems are scalable, future-proof, and designed to enhance comfort, convenience, and energy efficiency.',
    features: [
      {
        title: 'Lighting Control',
        description: 'Automated lighting with dimming, scheduling, occupancy sensing, and scene-based control for every room.',
      },
      {
        title: 'Climate Control',
        description: 'Smart thermostats and HVAC integration for zone-based temperature management and energy savings.',
      },
      {
        title: 'Motorized Blinds & Curtains',
        description: 'Automated window treatments that respond to schedules, sunlight, and your preferences.',
      },
      {
        title: 'Security Integration',
        description: 'Seamless integration with CCTV, doorbell cameras, motion sensors, and alarm systems.',
      },
      {
        title: 'Voice & App Control',
        description: 'Compatible with Amazon Alexa, Google Assistant, and dedicated mobile apps for hands-free control.',
      },
      {
        title: 'Energy Monitoring',
        description: 'Real-time energy consumption tracking and insights to optimize usage and reduce costs.',
      },
    ],
    benefits: [
      {
        title: 'Unmatched Convenience',
        description: 'Control your entire home from a single interface — smartphone, voice, or touch panel.',
      },
      {
        title: 'Energy Savings',
        description: 'Automated lighting, climate, and appliance scheduling significantly reduce energy waste.',
      },
      {
        title: 'Enhanced Security',
        description: 'Integrated security features with real-time alerts and remote monitoring for peace of mind.',
      },
      {
        title: 'Increased Property Value',
        description: 'Smart home features are increasingly sought after by homebuyers and add value to your property.',
      },
    ],
    process: [
      { step: 1, title: 'Needs Assessment', description: 'We discuss your lifestyle, preferences, and which areas of your home you want to automate.' },
      { step: 2, title: 'System Design', description: 'We design a customized automation system with device selection, control interfaces, and integration points.' },
      { step: 3, title: 'Installation', description: 'Our technicians install smart devices, controllers, and network infrastructure with minimal disruption.' },
      { step: 4, title: 'Programming & Training', description: 'We program scenes, schedules, and automations, and train you on using the system.' },
    ],
    technologies: [
      'KNX & Zigbee Protocols',
      'Smart Lighting Controllers',
      'HVAC Automation Controllers',
      'Motorized Blind Systems',
      'Voice Assistants (Alexa, Google)',
      'Energy Monitoring Platforms',
    ],
    faqs: [
      { question: 'Can smart home automation be installed in an existing home?', answer: 'Yes, we specialize in retrofitting smart home technology into existing homes with minimal disruption.' },
      { question: 'Do I need an internet connection for automation to work?', answer: 'Internet is required for remote access and voice control, but core automation functions work locally.' },
      { question: 'Is the system expandable?', answer: 'Yes, our systems are modular and scalable — you can start with basic automation and add more devices over time.' },
    ],
    relatedSlugs: ['cctv-surveillance', 'access-control', 'electrical-engineering'],
  },
  {
    slug: 'industrial-electrical-installation',
    title: 'Industrial Electrical Installation',
    shortDescription: 'Heavy-duty electrical installation and power distribution for factories, plants, and industrial facilities.',
    description: 'Specialized industrial electrical services including HV/LV distribution, motor control centres, and process power systems.',
    icon: 'Factory',
    overview: 'Our industrial division handles the most demanding electrical projects in manufacturing, processing, and industrial environments. We design and install high-capacity power distribution systems, motor control centres (MCCs), variable speed drives (VSDs), and process control infrastructure. Our engineers understand the critical nature of industrial operations and deliver solutions that maximize uptime, safety, and efficiency.',
    features: [
      {
        title: 'HV & LV Distribution',
        description: 'Design and installation of high-voltage and low-voltage distribution networks for industrial facilities.',
      },
      {
        title: 'Motor Control Centres (MCC)',
        description: 'Custom MCCs with VSDs, soft starters, and intelligent motor protection for process machinery.',
      },
      {
        title: 'Power Factor Correction',
        description: 'Capacitor banks and harmonic filters to improve power quality and reduce utility penalties.',
      },
      {
        title: 'Substation & Transformer Installation',
        description: 'Supply and installation of transformers, switchgear, and substation equipment.',
      },
      {
        title: 'Process Control & Instrumentation',
        description: 'PLC panels, SCADA systems, and instrumentation for automated process control.',
      },
      {
        title: 'Earthing & Lightning Protection',
        description: 'Comprehensive earthing systems and lightning protection for personnel and equipment safety.',
      },
    ],
    benefits: [
      {
        title: 'Maximum Uptime',
        description: 'Robust design and high-quality components minimize downtime and production interruptions.',
      },
      {
        title: 'Energy Optimization',
        description: 'Power factor correction and efficient distribution reduce energy costs and improve system performance.',
      },
      {
        title: 'Safety Compliance',
        description: 'Systems designed to meet industrial safety standards, protecting personnel and equipment.',
      },
      {
        title: 'Scalable Infrastructure',
        description: 'Modular designs that accommodate future expansion and increased power demands.',
      },
    ],
    process: [
      { step: 1, title: 'Site & Load Analysis', description: 'We assess your facility, analyze power requirements, and review existing electrical infrastructure.' },
      { step: 2, title: 'System Engineering', description: 'Our engineers design the distribution network, MCC layouts, and control system architecture.' },
      { step: 3, title: 'Installation & Integration', description: 'Specialized industrial electricians install equipment, run cabling, and integrate with existing systems.' },
      { step: 4, title: 'Testing & Commissioning', description: 'Comprehensive testing of all systems including insulation resistance, load testing, and functional checks.' },
    ],
    technologies: [
      'HV & LV Switchgear',
      'Motor Control Centres (MCC)',
      'Variable Speed Drives (VSD)',
      'PLC & SCADA Systems',
      'Power Factor Correction Units',
      'Earthing & Lightning Protection',
    ],
    faqs: [
      { question: 'Do you handle high-voltage installations?', answer: 'Yes, our team is qualified to design and install HV distribution systems including transformers and switchgear.' },
      { question: 'Can you upgrade existing industrial electrical systems?', answer: 'Absolutely. We specialize in retrofits and upgrades that improve capacity, efficiency, and safety.' },
      { question: 'What safety standards do you follow?', answer: 'We follow Nigerian electrical regulations, international standards (IEC, IEEE), and site-specific safety requirements.' },
    ],
    relatedSlugs: ['electrical-engineering', 'solar-energy-systems', 'maintenance-support'],
  },
  {
    slug: 'maintenance-support',
    title: 'Maintenance & Support',
    shortDescription: 'Planned and reactive maintenance services for electrical, solar, and security systems.',
    description: 'Keep your systems running at peak performance with our comprehensive maintenance programs and responsive support.',
    icon: 'Wrench',
    overview: 'Our maintenance and support division ensures that your electrical, solar, security, and automation systems continue to perform reliably long after installation. We offer flexible maintenance plans ranging from basic periodic inspections to comprehensive full-service contracts with guaranteed response times. Our team of certified technicians is available for both scheduled preventive maintenance and emergency reactive support, giving you peace of mind and maximum system uptime.',
    features: [
      {
        title: 'Preventive Maintenance',
        description: 'Scheduled inspections, cleaning, testing, and adjustments to prevent failures and extend equipment life.',
      },
      {
        title: 'Corrective Maintenance',
        description: 'Rapid diagnosis and repair of faults to restore systems to full operation with minimal downtime.',
      },
      {
        title: '24/7 Emergency Support',
        description: 'Round-the-clock emergency response for critical systems including power, security, and fire alarms.',
      },
      {
        title: 'System Monitoring',
        description: 'Remote monitoring of solar, UPS, and electrical systems for proactive issue detection and alerts.',
      },
      {
        title: 'Spare Parts Management',
        description: 'Stock management and rapid sourcing of genuine spare parts for all installed systems.',
      },
      {
        title: 'Annual Service Contracts',
        description: 'Comprehensive annual contracts covering all maintenance, testing, and priority response.',
      },
    ],
    benefits: [
      {
        title: 'Extended Equipment Life',
        description: 'Regular maintenance significantly extends the operational life of your systems and equipment.',
      },
      {
        title: 'Reduced Downtime',
        description: 'Preventive care and rapid response minimize system downtime and business interruption.',
      },
      {
        title: 'Predictable Costs',
        description: 'Fixed-price maintenance contracts eliminate surprise repair bills and simplify budgeting.',
      },
      {
        title: 'Compliance & Safety',
        description: 'Regular testing and documentation ensure compliance with insurance requirements and safety regulations.',
      },
    ],
    process: [
      { step: 1, title: 'System Audit', description: 'We conduct a comprehensive audit of your installed systems to assess condition and identify priorities.' },
      { step: 2, title: 'Maintenance Plan Design', description: 'We create a customized maintenance plan with schedules, scope, and response times tailored to your needs.' },
      { step: 3, title: 'Scheduled Maintenance', description: 'Our technicians perform preventive maintenance visits according to the agreed schedule.' },
      { step: 4, title: 'Ongoing Support', description: 'We provide continuous support, emergency response, and periodic performance reporting.' },
    ],
    technologies: [
      'Computerized Maintenance Management System (CMMS)',
      'Remote Monitoring Platforms',
      'Thermal Imaging Cameras',
      'Electrical Test Equipment',
      'Solar System Diagnostic Tools',
      'Battery Testing & Analysis Equipment',
    ],
    faqs: [
      { question: 'Do I need a maintenance contract?', answer: 'While not mandatory, a maintenance contract ensures priority service, predictable costs, and extended equipment life.' },
      { question: 'How quickly do you respond to emergencies?', answer: 'Our standard emergency response time is within 4 hours for contract clients in Lagos.' },
      { question: 'Can you maintain systems installed by other companies?', answer: 'Yes, we can take over maintenance of systems originally installed by other providers.' },
    ],
    relatedSlugs: ['electrical-engineering', 'solar-energy-systems', 'fire-alarm-systems'],
  },
]

export function getServiceBySlug(slug: string): ServicePageData | undefined {
  return servicePages.find((s) => s.slug === slug)
}

export function getRelatedServices(slugs: string[]): ServicePageData[] {
  return servicePages.filter((s) => slugs.includes(s.slug))
}
