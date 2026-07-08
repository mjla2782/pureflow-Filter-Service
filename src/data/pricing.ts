// Shared pricing configuration for PureFlow
// Central source of truth for all plan tiers, intervals, and prices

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
  { id: 'monthly', label: 'Monthly', discount: 0 },
  { id: 'quarterly', label: 'Quarterly', discount: 0, note: '3-month billing' },
  { id: 'annual', label: 'Annual', discount: 0, note: 'Best value' },
]

export const PRICES: Record<string, Record<string, { amount: number; display: string }>> = {
  basic: {
    monthly: { amount: 14.99, display: '$14.99' },
    quarterly: { amount: 44.97, display: '$44.97' },
    annual: { amount: 179.88, display: '$179.88' },
  },
  premium: {
    monthly: { amount: 18.99, display: '$18.99' },
    quarterly: { amount: 56.97, display: '$56.97' },
    annual: { amount: 227.88, display: '$227.88' },
  },
  allergy: {
    monthly: { amount: 22.99, display: '$22.99' },
    quarterly: { amount: 68.97, display: '$68.97' },
    annual: { amount: 275.88, display: '$275.88' },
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

export const STRIPE_PRICE_IDS: Record<string, Record<string, string>> = {
  basic: {
    monthly: 'price_1TqNnzCinQw2xamG2jp8AqO5',
    quarterly: 'price_1TqjaFCinQw2xamGC6PzCrMY',
    annual: 'price_1TqjZFCinQw2xamGETowVISk',
  },
  premium: {
    monthly: 'price_1TqNnzCinQw2xamGMW3BCAj5',
    quarterly: 'price_1TqjaFCinQw2xamGl5QiFuks',
    annual: 'price_1TqjZGCinQw2xamG6rv8c8FF',
  },
  allergy: {
    monthly: 'price_1TqNo0CinQw2xamG0mfhC0Bw',
    quarterly: 'price_1TqjaFCinQw2xamGWgkl2AOC',
    annual: 'price_1TqjZGCinQw2xamGEk3zxAH1',
  },
}