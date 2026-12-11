import {
  Code2,
  Landmark,
  ListChecks,
  MessagesSquare,
  Repeat,
  Search,
  Sparkles
} from 'lucide-react'

import { Mail } from 'lucide-react'

import { FaLinkedin, FaGithub } from 'react-icons/fa'

export const skills = [
  {
    icon: ListChecks,
    title: 'Product Ownership',
    description:
      'Prioritising a backlog by client impact and delivery effort, balancing new features against modernisation, and turning business needs into clear requirements.',
    origin: 'pm'
  },
  {
    icon: Search,
    title: 'Discovery',
    description:
      'Looking at how clients use the product, finding pain points and testing assumptions with stakeholders before work starts.',
    origin: 'pm'
  },
  {
    icon: Code2,
    title: 'Technical Depth',
    description:
      "Hands-on with React, TypeScript and C#/.NET. I led the migration of parts of a .NET MVC platform to React, including a micro-frontend setup with Module Federation, and I'm comfortable with system design. That lets me judge trade-offs and scope work realistically.",
    origin: 'dev'
  },
  {
    icon: Repeat,
    title: 'Delivery & Scrum',
    description:
      'Scrum Master for the team: running ceremonies, removing blockers and keeping delivery on track.',
    origin: 'both'
  },
  {
    icon: MessagesSquare,
    title: 'Stakeholder Communication',
    description:
      'Translating between engineers, designers and the business, so everyone works from the same goal.',
    origin: 'both'
  },
  {
    icon: Landmark,
    title: 'Market Surveillance & Financial Services',
    description:
      'Product work on market surveillance in capital markets, grounded in UK wealth management and regulatory experience.',
    origin: 'domain'
  },
  {
    icon: Sparkles,
    title: 'Working with AI',
    description:
      'Using AI day to day to break down requirements, draft tickets and write up notes, and AI coding assistants in development.',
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
  both: 'bg-muted text-muted-foreground',
  domain: 'bg-[hsl(185_30%_90%)] text-[hsl(190_65%_20%)]'
}

export const originLabels: Record<string, string> = {
  dev: 'Engineering',
  pm: 'Product',
  both: 'Hybrid',
  domain: 'Domain'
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
  { id: 'etosha', label: 'Namibia', country: 'Namibia', tagline: '' },
  { id: 'sun-city', label: 'Pilanesberg', country: 'South Africa', tagline: '' }
]
