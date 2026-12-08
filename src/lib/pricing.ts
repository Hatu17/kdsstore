/**
 * Starting prices shown on /pricing.
 *
 * These are placeholder amounts. Edit the `pkr` and `usd` values to match
 * your real rates; everything on the Pricing page reads from this file.
 */

export type Package = {
  id: string
  name: string
  tagline: string
  pkr: number
  usd: number
  includes: string[]
  featured?: boolean
}

export const packages: Package[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'One focused creative piece.',
    pkr: 3000,
    usd: 12,
    includes: [
      'One design (thumbnail, post, poster or card)',
      '2 rounds of revisions',
      'Delivery in 2–3 working days',
      'High-resolution PNG / JPG',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    tagline: 'A small set that works together.',
    pkr: 8000,
    usd: 30,
    featured: true,
    includes: [
      'Up to 4 matching designs or one logo',
      '3 rounds of revisions',
      'Delivery in 3–5 working days',
      'Print-ready PDF plus web formats',
      'Source file on request',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'A complete creative package.',
    pkr: 20000,
    usd: 75,
    includes: [
      'Logo + brand colours & type',
      'Business card and 5 social templates',
      'Unlimited small revisions for 14 days',
      'Delivery in 7–10 working days',
      'All source files and a one-page brand guide',
    ],
  },
]

export const serviceRates: {
  category: string
  items: { name: string; pkr: number; usd: number }[]
}[] = [
  {
    category: 'Branding & Identity',
    items: [
      { name: 'Logo design', pkr: 4000, usd: 15 },
      { name: 'Business cards', pkr: 1500, usd: 6 },
      { name: 'Brand identity kit', pkr: 15000, usd: 55 },
    ],
  },
  {
    category: 'Digital Graphic Design',
    items: [
      { name: 'YouTube thumbnail', pkr: 1500, usd: 6 },
      { name: 'Social media post', pkr: 1000, usd: 4 },
      { name: 'Poster or banner', pkr: 2000, usd: 8 },
    ],
  },
  {
    category: 'Print & Stationery',
    items: [
      { name: 'Wedding invitation', pkr: 3500, usd: 13 },
      { name: 'Greeting card', pkr: 1500, usd: 6 },
      { name: 'Invoice design', pkr: 1500, usd: 6 },
    ],
  },
  {
    category: 'AI Creative Services',
    items: [
      { name: 'AI video (up to 30s)', pkr: 6000, usd: 22 },
      { name: 'UGC-style ad', pkr: 8000, usd: 30 },
      { name: 'Prompt engineering session', pkr: 3000, usd: 12 },
    ],
  },
]

export function formatPKR(amount: number) {
  return `PKR ${amount.toLocaleString('en-US')}`
}
