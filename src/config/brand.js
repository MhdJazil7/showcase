/**
 * Central Portfolio Configuration
 * Customize brand names, cities, contact channels, and INR formatting here.
 */

export const PORTFOLIO_DEMOS = [
  {
    id: 'interior',
    num: '01',
    path: '/',
    shortLabel: 'Interior Design',
    mobileLabel: 'Interior',
    brandName: 'Kaira & Co.',
    tagline: 'Spatial Architecture & Interior Consultancy',
    city: 'Mumbai · New Delhi · Goa',
    accentColor: '#8E6A45',
  },
  {
    id: 'abroad',
    num: '02',
    path: '/study-abroad',
    shortLabel: 'Study Abroad',
    mobileLabel: 'Abroad',
    brandName: 'Meridian Scholars',
    tagline: 'Global University Admissions & Visa Advisory',
    city: 'Bengaluru · Kochi · London',
    accentColor: '#10213D',
  },
  {
    id: 'dental',
    num: '03',
    path: '/dental',
    shortLabel: 'Dental Clinic',
    mobileLabel: 'Dental',
    brandName: 'Alba Dental',
    tagline: 'Microscopic Restorative & Cosmetic Dentistry',
    city: 'Indiranagar · Bandra West',
    accentColor: '#153B33',
  },
  {
    id: 'salon',
    num: '04',
    path: '/salon',
    shortLabel: 'Luxury Salon',
    mobileLabel: 'Salon',
    brandName: 'Solène House',
    tagline: 'Hair Couture, Botanical Skin & Bridal Lounge',
    city: 'Juhu · Khan Market',
    accentColor: '#B65B43',
  },
]

export const AGENCY_CONTACT = {
  email: 'hello@bespokeweb.in',
  phone: '+91 98765 43210',
  year: '2026',
}

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}
