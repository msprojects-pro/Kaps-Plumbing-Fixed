/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, Project, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: 'boiler-installation',
    title: 'Boiler Installation & Servicing',
    description: 'A-rated energy-efficient boiler replacements and annual safety servicing to ensure warm, hassle-free winters.',
    iconName: 'Flame',
    highlights: [
      'Gas Safe Registered Installations',
      'System Power Flushing Included',
      'Up to 10-Year Manufacturer Warranties',
      'Annual Safety & Efficiency Tune-ups'
    ]
  },
  {
    id: 'central-heating',
    title: 'Central Heating Systems',
    description: 'Complete system design, smart thermostats, underfloor heating, and power flushing for ultimate home comfort.',
    iconName: 'Thermometer',
    highlights: [
      'Smart Thermostat Integration (Nest/Hive)',
      'Underfloor Heating Design & Install',
      'System balancing & performance optimization',
      'System upgrades & replacement parts'
    ]
  },
  {
    id: 'gas-appliances',
    title: 'Gas Appliance Repairs',
    description: 'Expert diagnostics and repairs for gas hobs, cookers, and fires. Certified Landlord Gas Safety Certificates (CP12).',
    iconName: 'ShieldAlert',
    highlights: [
      'Landlord CP12 Safety Certifications',
      'Gas Cooker & Hob Installations',
      'Safe diagnostics & pressure testing',
      'CO2 alarm testing & compliance'
    ]
  },
  {
    id: 'general-plumbing',
    title: 'General Plumbing Services',
    description: 'From dripping taps and running toilets to waste pipes and water pumps. Standard plumbing issues fixed promptly.',
    iconName: 'Wrench',
    highlights: [
      'Tap, Shower & Basin Replacements',
      'Sinks, Toilets & Waste Disposals',
      'Water Tank & Cylinder Servicing',
      'Quality components with guarantees'
    ]
  },
  {
    id: 'emergency-plumbing',
    title: 'Emergency Plumbing (24/7)',
    description: 'Rapid response for burst pipes, severe water leaks, flooding, or sudden heating breakdowns. Always ready.',
    iconName: 'AlertTriangle',
    highlights: [
      '24/7 Rapid Response Unit',
      'Water shutoff and structural protection',
      'Immediate diagnostic & prompt containment',
      'Transparent emergency pricing'
    ]
  },
  {
    id: 'bathroom-installations',
    title: 'Bathroom Installations',
    description: 'Turnkey luxury bathroom refits from bespoke plumbing layout and modern fixtures to tiling and styling.',
    iconName: 'Bath',
    highlights: [
      'Bespoke Wetroom & Shower Enclosures',
      'Premium Tiling & Underfloor Heating',
      'Luxury Brassware & Basin Installations',
      'Complete project management from start to finish'
    ]
  },
  {
    id: 'radiator-installation',
    title: 'Radiators & Thermostatic Valves',
    description: 'Upgrade to elegant designer radiators or energy-efficient thermostatic valves (TRVs) to reduce utility bills.',
    iconName: 'Grid',
    highlights: [
      'Designer & Column Radiators',
      'Smart Radiator Valve Upgrades',
      'Radiator Bleeding & cold-spot fixes',
      'System-friendly pipe modifications'
    ]
  },
  {
    id: 'leak-detection',
    title: 'Leak Detection & Repairs',
    description: 'Non-destructive leak detection using specialized acoustic and thermal imaging. Pinpoint accuracy to save costs.',
    iconName: 'Droplet',
    highlights: [
      'Non-destructive electronic tracing',
      'Acoustic and thermal diagnostics',
      'Immediate pipe repair & containment',
      'Damp assessment and preventive tips'
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Bespoke Combi Boiler Upgrade',
    category: 'heating',
    imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800',
    description: 'Installation of a high-efficiency Worcester Bosch combi boiler in Knighton, Leicester, integrating smart home controls.',
    completionDate: 'May 2026'
  },
  {
    id: 'proj-2',
    title: 'Luxury En-suite Bathroom Refit',
    category: 'bathroom',
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    description: 'A complete custom master en-suite conversion featuring black brassware, a wall-hung toilet, walk-in shower, and marble tiling.',
    completionDate: 'April 2026'
  },
  {
    id: 'proj-3',
    title: 'Underfloor Heating & Pipework',
    category: 'heating',
    imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800',
    description: 'Multi-zone manifold routing and premium underfloor heating loop layout for a new kitchen extension in Oadby.',
    completionDate: 'March 2026'
  },
  {
    id: 'proj-4',
    title: 'Copper Manifold & Heating Upgrade',
    category: 'plumbing',
    imageUrl: 'https://images.unsplash.com/photo-1585131131100-c9ffd9464e1c?auto=format&fit=crop&q=80&w=800',
    description: 'Heavy duty commercial-grade copper pipe installation and water-pressure booster pump integration in Leicester City Center.',
    completionDate: 'February 2026'
  },
  {
    id: 'proj-5',
    title: 'Designer Radiator Installation',
    category: 'heating',
    imageUrl: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&q=80&w=800',
    description: 'Upgrading cast iron storage radiators to anthracite grey vertical column radiators across a period house in Stoneygate.',
    completionDate: 'January 2026'
  },
  {
    id: 'proj-6',
    title: 'Emergency Main Valve Repair',
    category: 'plumbing',
    imageUrl: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&q=80&w=800',
    description: 'Rapid trace, access, and copper weld repair of a high-pressure burst main line under a residential utility floor.',
    completionDate: 'December 2025'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Sarah Jenkins',
    role: 'Homeowner',
    rating: 5,
    content: 'KAPS installed our new combi boiler last week. They were incredibly professional, clean, and completed the job in one day. Highly recommend them!',
    date: '2 weeks ago',
    location: 'Knighton, Leicester'
  },
  {
    id: 'test-2',
    name: 'David Patel',
    role: 'Landlord',
    rating: 5,
    content: 'Excellent service. I always use KAPS for my annual CP12 landlord certificates and emergency plumbing repairs. Extremely reliable and very fair pricing.',
    date: '1 month ago',
    location: 'Oadby, Leicester'
  },
  {
    id: 'test-3',
    name: 'Emma Woodhouse',
    role: 'Bespoke Bathroom Project',
    rating: 5,
    content: 'We are thrilled with our new bathroom! KAPS handled everything from moving the waste pipes to installing a beautiful wetroom. The attention to detail is outstanding.',
    date: '2 months ago',
    location: 'Stoneygate, Leicester'
  },
  {
    id: 'test-4',
    name: 'Marcus Sterling',
    role: 'Emergency Client',
    rating: 5,
    content: 'A burst pipe on a Sunday morning was my worst nightmare, but KAPS answered immediately and arrived within 30 minutes. Stopped the leak and fixed it on the spot.',
    date: '3 months ago',
    location: 'Leicester Forest East'
  }
];
