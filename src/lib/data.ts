import {
  Code2,
  Users,
  BarChart3,
  Lightbulb,
  GitBranch,
  MessageSquare,
  Landmark
} from 'lucide-react'

import { Mail } from 'lucide-react'

import { FaLinkedin, FaGithub } from 'react-icons/fa'

export const skills = [
  {
    icon: Code2,
    title: 'Frontend Architecture',
    description:
      'Modern React/TypeScript architecture, design systems, micro-frontend, performance optimisation, and scalable frontend patterns.',
    origin: 'dev'
  },
  {
    icon: Users,
    title: 'User Research',
    description:
      'Customer interviews, journey mapping, and turning real user behaviour into actionable product requirements.',
    origin: 'pm'
  },
  {
    icon: BarChart3,
    title: 'Data-Driven Decisions',
    description:
      'Analytics, experimentation frameworks, and defining the metrics that matter for product impact.',
    origin: 'both'
  },
  {
    icon: Lightbulb,
    title: 'Product Strategy',
    description:
      'Roadmaps, prioritisation, OKRs, and aligning teams around clear, outcome‑driven goals.',
    origin: 'pm'
  },
  {
    icon: GitBranch,
    title: 'Agile & Delivery',
    description:
      'Scrum, sprint planning, backlog prioritisation and refinement, discovery, requirements, and shipping iteratively with cross‑functional teams.',
    origin: 'both'
  },
  {
    icon: MessageSquare,
    title: 'Cross-Functional Comms',
    description:
      'Translating between engineering, design, and business stakeholders to drive clarity and momentum.',
    origin: 'both'
  },
  {
    icon: Landmark,
    title: 'Financial Services',
    description:
      'UK wealth management background, with regulatory grounding in UK financial services.',
    origin: 'both'
  }
]

export const projects = [
  {
    tag: '0 → 1 Product',
    title: 'Uber Round‑Up',
    description:
      'Uber has a wallet product almost nobody uses. I designed a passive savings mechanism to change that.',
    metrics: [
      'Passive micro‑savings',
      'Higher repeat rides',
      'Reduced payment friction'
    ],
    link: 'https://docs.google.com/document/d/1zSNOFv9Uw2KAw1lqBeNXuDdzbvj7a55Z/edit',
    linkLabel: 'Open the Uber Round-Up case study (opens in a new tab)',
    concept: true,
    disclaimer: 'Independent concept, not affiliated with Uber.'
  },
  {
    tag: 'COMMUNITY IMPACT',
    title: 'Sporting Kids Website',
    description:
      'Sporting kids is a sports organisation that supports its local community in Hemel Hempstead and surrounding areas. I created a website that allows parents and schools to easily discover programmes whilst increasing sign‑ups for kids’ activities.',
    metrics: [
      'Clearer programme discovery',
      ' Higher trust from parents/teachers',
      'Increased trust + credibility for the business'
    ],
    link: 'https://www.sportingkids.co.uk',
    linkLabel: 'Visit the Sporting Kids website (opens in a new tab)',
    concept: false,
    disclaimer: ''
  },
  {
    tag: 'CONSUMER PRODUCT STRATEGY',
    title: 'TikTok Study Mode',
    description:
      'Created a focused revision experience for GCSE/A‑Level students with exam‑aligned playlists, verified educators, and a distraction‑free feed — transforming scrolling into purposeful micro‑learning.',
    metrics: [
      'Safer learning environment',
      'Better access to community info and updates',
      'Reduced doom‑scrolling'
    ],
    link: 'https://docs.google.com/document/d/1cN_xdfk0AtfRxN5n8juCsFwiUItYKg2qhebPvatNqEU/edit?tab=t.0#heading=h.z6ne0og04bp5',
    linkLabel: 'Open the TikTok Study Mode case study (opens in a new tab)',
    concept: true,
    disclaimer: 'Independent concept, not affiliated with TikTok.'
  },
  {
    tag: '0 → 1 PRODUCT',
    title: 'FinTraxx',
    description:
      'Building a lightweight budgeting tool focused on clarity, habit‑building, and reducing financial stress for young professionals.',
    metrics: [
      ' Simple, intuitive UI',
      ' Behaviour‑driven design',
      'Built from real user pain points'
    ],
    link: 'https://fintraxx.netlify.app/',
    linkLabel: 'Visit the FinTraxx site (opens in a new tab)',
    concept: false,
    disclaimer: ''
  }
]

export const links = [
  { icon: Mail, label: 'Email', href: 'mailto:benga.olasebikan@gmail.com' },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/gbenga-olasebikan'
  },
  { icon: FaGithub, label: 'GitHub', href: 'https://github.com/BengaCodes' }
]

export const originColors: Record<string, string> = {
  dev: 'bg-primary/10 text-primary',
  pm: 'bg-accent/10 text-accent-text',
  both: 'bg-muted text-muted-foreground'
}

export const originLabels: Record<string, string> = {
  dev: 'Engineering',
  pm: 'Product',
  both: 'Hybrid'
}

// Gallery ("Beyond the screen"). Edit the text here; no component changes needed.
// An album only appears on the site once it has photos (see `npm run photos`).
export const gallerySection = {
  eyebrow: 'OFF THE CLOCK',
  heading: 'Beyond the screen',
  intro: 'A few frames from the places that keep me curious.'
}

export const galleryAlbums = [
  { id: 'nairobi', label: 'Nairobi', country: 'Kenya', tagline: '' },
  { id: 'etosha', label: 'Etosha', country: 'Namibia', tagline: '' },
  // Placeholder label: to be confirmed.
  { id: 'sun-city', label: 'Sun City', country: 'South Africa', tagline: '' }
]
