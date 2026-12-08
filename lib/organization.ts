import { HOME_FAQ } from './faq.ts';
import { SERVICES } from './services.ts';

// AI assistants skip JSON-LD, so every description here is text the homepage shows.
const answer = (q: string) => HOME_FAQ.find(([x]) => x === q)![1];



export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Stash Labs',
  url: 'https://www.stashlabs.com.au',
  logo: 'https://www.stashlabs.com.au/android-chrome-512x512.png',
  description: answer('What does Stash Labs do?'),
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Sydney',
    addressRegion: 'NSW',
    addressCountry: 'AU',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    email: 'team@stashlabs.com.au',
    areaServed: 'AU',
    availableLanguage: ['English'],
  },
  areaServed: [
    { '@type': 'Place', name: 'Western Sydney' },
    { '@type': 'City', name: 'Sydney' },
    { '@type': 'Country', name: 'Australia' },
  ],
  sameAs: [
    'https://www.instagram.com/stash.labs/',
    'https://www.google.com/maps?cid=8019480308503402308',
  ],
  email: 'team@stashlabs.com.au',
  foundingDate: '2024',
  numberOfEmployees: { '@type': 'QuantitativeValue', value: 3 },
  makesOffer: [
    ...SERVICES.map(({ name, description }) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name, description, areaServed: 'Sydney' },
    })),
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'SoftwareApplication',
        name: 'TimeTally',
        applicationCategory: 'BusinessApplication',
        description: 'Digital timesheets for Australian businesses.',
        url: 'https://www.timetally.com.au/',
        operatingSystem: 'Web',
      },
    },
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: 'Hours Check',
        description: answer('What is an Hours Check?'),
        areaServed: 'AU',
      },
    },
  ],
};
