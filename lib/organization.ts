import { SITE_DESCRIPTION } from './seo.ts';

const SERVICES = [
  ['Business systems', 'We connect the business systems you already pay for, so nobody retypes the same job.'],
  ['Custom software', 'We build custom software when nothing off the shelf fits, at a fixed price quoted up front.'],
  ['Websites', 'We design and build websites for small businesses, with enquiries going straight into your tools.'],
] as const;

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Stash Labs',
  url: 'https://www.stashlabs.com.au',
  logo: 'https://www.stashlabs.com.au/android-chrome-512x512.png',
  description: SITE_DESCRIPTION,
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
    ...SERVICES.map(([name, description]) => ({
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
        description:
          'A free on-site or video visit that ends with a written report on the hours a business loses to admin.',
        areaServed: 'AU',
      },
    },
  ],
};
