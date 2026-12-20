/**
 * Central Portfolio Configuration
 * Tailored for Kerala client presentations (Kochi, Trivandrum, Calicut, Thrissur).
 */

export const PORTFOLIO_DEMOS = [
  {
    id: 'interior',
    num: '01',
    path: '/',
    shortLabel: 'Interior Design',
    mobileLabel: 'Interior',
    brandName: 'Kaira & Co.',
    tagline: 'Home & Commercial Interior Consultancy',
    city: 'Kochi · Trivandrum · Calicut',
    accentColor: '#8E6A45',
  },
  {
    id: 'abroad',
    num: '02',
    path: '/study-abroad',
    shortLabel: 'Study Abroad',
    mobileLabel: 'Abroad',
    brandName: 'Meridian Scholars',
    tagline: 'Global Admissions & Visa Guidance',
    city: 'Kochi · Calicut · Trivandrum',
    accentColor: '#10213D',
  },
  {
    id: 'dental',
    num: '03',
    path: '/dental',
    shortLabel: 'Dental Clinic',
    mobileLabel: 'Dental',
    brandName: 'Alba Dental',
    tagline: 'Gentle Cosmetic & Implant Dentistry',
    city: 'Panampilly Nagar, Kochi · Kowdiar, Trivandrum',
    accentColor: '#153B33',
  },
  {
    id: 'salon',
    num: '04',
    path: '/salon',
    shortLabel: 'Luxury Salon',
    mobileLabel: 'Salon',
    brandName: 'Solène House',
    tagline: 'Hair Styling, Skin Care & Bridal Studio',
    city: 'Kochi · Calicut · Trivandrum',
    accentColor: '#B65B43',
  },
]

export const AGENCY_CONTACT = {
  email: 'hello@bespokeweb.in',
  phone: '+91 98470 12345',
  year: '2026',
}

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}
