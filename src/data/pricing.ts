// Shared pricing configuration for PureFlow Filter Service
// "The Home Air Care Membership" — program name

export const PROGRAM_NAME = 'The Home Air Care Membership'

export const TIERS = [
  {
    id: 'basic',
    name: 'Basic',
    filter: 'Standard (MERV 8)',
    desc: 'Great for standard home systems. Catches dust, pollen, and common airborne particles.',
    popular: false,
  },
  {
    id: 'premium',
    name: 'Premium',
    filter: 'Premium (MERV 11)',
    desc: 'Enhanced filtration for better air quality. Ideal for homes with pets or allergies.',
    popular: true,
  },
  {
    id: 'allergy',
    name: 'Allergy',
    filter: 'Allergy (MERV 13)',
    desc: 'Maximum protection. Captures microscopic particles — perfect for allergy sufferers.',
    popular: false,
  },
]

export const INTERVALS = [
  { id: 'monthly', label: 'Monthly', badge: null },
  { id: 'quarterly', label: 'Quarterly', badge: 'Save 10%', note: 'Every 3 months' },
  { id: 'annual', label: 'Annual', badge: 'Save 15%', note: 'Best value' },
]

export const PRICES: Record<string, Record<string, { amount: number; display: string }>> = {
  basic: {
    monthly: { amount: 14.99, display: '$14.99' },
    quarterly: { amount: 40.00, display: '$40.00' },
    annual: { amount: 150.00, display: '$150.00' },
  },
  premium: {
    monthly: { amount: 18.99, display: '$18.99' },
    quarterly: { amount: 55.00, display: '$55.00' },
    annual: { amount: 210.00, display: '$210.00' },
  },
  allergy: {
    monthly: { amount: 22.99, display: '$22.99' },
    quarterly: { amount: 62.00, display: '$62.00' },
    annual: { amount: 250.00, display: '$250.00' },
  },
}

export const FEATURES = [
  'Premium HVAC filter delivered on schedule',
  'Professional installation & old filter disposal',
  'Basic system inspection each visit',
  'Online account dashboard',
  'Flexible rescheduling',
  'Early-warning system reports',
]

export const MULTI_UNIT_NOTE = 'Additional units in the same home: $8–$10/mo each'
export const ONE_TIME_NOTE = 'One-time filter change service (1-inch filters): Starting at $24.99'
export const FILTER_THICKNESS_NOTE = 'Prices shown are for standard 1-inch filters. 2-inch filters are priced differently — contact us for a quote.'

export const STRIPE_PRICE_IDS: Record<string, Record<string, string>> = {
  basic: {
    monthly: 'price_1TqNnzCinQw2xamG2jp8AqO5',
    quarterly: 'price_1TtrqrCinQw2xamGg97TcfWo',
    annual: 'price_1TtrqsCinQw2xamG6ZZ6Z7EN',
  },
  premium: {
    monthly: 'price_1TqNnzCinQw2xamGMW3BCAj5',
    quarterly: 'price_1TtrqsCinQw2xamGmLmQKgii',
    annual: 'price_1TtrqsCinQw2xamGVDfTo83U',
  },
  allergy: {
    monthly: 'price_1TqNo0CinQw2xamG0mfhC0Bw',
    quarterly: 'price_1TtrqsCinQw2xamG0dizxK3W',
    annual: 'price_1TtrqsCinQw2xamGjiLmIGil',
  },
}