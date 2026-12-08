import type { Metadata } from 'next';
import type { Faq } from './faq.ts';

export type Service = {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  points: string[];
  faq: Faq[];
};

const DATA_FAQ: Faq = [
  'Who can see our data?',
  'Everything runs in accounts you own. We never use personal logins.',
];

export const SERVICES: Service[] = [
  {
    slug: 'business-systems',
    name: 'Business systems',
    title: 'Business Systems Integration, Western Sydney | Stash Labs',
    description:
      'We connect the business systems you already pay for, so jobs, invoices and timesheets stop getting retyped. Western Sydney engineers, on site.',
    h1: 'Your tools, connected, so nobody retypes the same job.',
    intro:
      'Most small businesses already pay for the right software. What is missing is the link between them. We sit with your team, find where the same details get typed twice, and connect the tools you already run.',
    points: [
      'Jobs, invoices and timesheets that flow from one system to the next',
      'No new platform to learn, and no lock-in',
      'Fixed price, documented, and your team trained to use it',
    ],
    faq: [
      [
        'What does business systems integration mean?',
        'Getting the software you already use to share information, so a job, client or timesheet entered once shows up everywhere it is needed. No more copying between apps and spreadsheets.',
      ],
      ['Do we have to switch software?', "Almost never. We work with what you've got."],
      [
        'How do you find what to connect?',
        'We start with a free Hours Check. We watch how the work gets done, then put a dollar figure on the hours lost to retyping and chasing.',
      ],
      DATA_FAQ,
    ],
  },
  {
    slug: 'custom-software',
    name: 'Custom software',
    title: 'Custom Business Software in Western Sydney | Stash Labs',
    description:
      'When nothing off the shelf fits, we build software around how your team already works. Fixed price and documented. Start with a free Hours Check.',
    h1: 'Software built around how your team already works.',
    intro:
      'Sometimes the tool you need does not exist, or costs more than the problem. We build small, focused software that fits the way your business runs and connects to the systems you already pay for.',
    points: [
      'Built for the one job your team does every day',
      'Connects to the tools you already run',
      "Fixed price before we start, documented and handed over so you're never stuck with us",
    ],
    faq: [
      [
        'How much does custom software cost for a small business?',
        "It depends on what it has to do, so we don't guess. The Hours Check report shows what the fix is worth to you, then we quote a fixed price before anything is built.",
      ],
      [
        'When is custom software worth it?',
        'When the same job eats hours every week and no off-the-shelf app fits it. The Hours Check report shows what the fix is worth, so you can decide before anything is built.',
      ],
      [
        'What happens after it is built?',
        'We stay on. Our monthly support plans cover fixes and changes as the business grows.',
      ],
      DATA_FAQ,
    ],
  },
  {
    slug: 'websites',
    name: 'Websites',
    title: 'Small Business Websites in Western Sydney | Stash Labs',
    description:
      'Websites for small businesses that send enquiries straight into the tools you already use, so nothing gets retyped. Western Sydney engineers.',
    h1: 'A website that sends enquiries straight into your tools.',
    intro:
      'A website should bring in work without adding admin. We design and build websites for small businesses and connect the enquiry form to the systems you already use, or build a simple system for it, so new leads land where your team works.',
    points: [
      'Enquiries go straight into your tools, or a simple system we build for them',
      'Fast, easy to read on a phone, and built so Google can read it properly',
      "Fixed price, documented and handed over so you're never stuck with us",
    ],
    faq: [
      [
        'Do you build websites?',
        "Yes. We design and build websites for small businesses, and connect the enquiry form to the tools you already use. If those tools can't take it, we build a simple system that can, so nothing gets retyped.",
      ],
      [
        'What does a website cost?',
        "We quote a fixed price in writing before we build anything. Half is paid to start and half once it's running smoothly.",
      ],
      [
        'Can you take over our existing website?',
        "We'll look at what you have and help where we can, but we usually rebuild it. We don't look after WordPress or website-builder sites, so you end up with a site we built and can support.",
      ],
      [
        'Do you do SEO?',
        "Yes. Every site we build is set up so Google can read it properly, and we can help with SEO after launch. Nobody can promise a ranking, so we don't.",
      ],
      DATA_FAQ,
    ],
  },
];

/** A page-level openGraph replaces the layout's whole object, so repeat the site fields and the share image. */
export function serviceMetadata(slug: string): Metadata {
  const s = SERVICES.find((x) => x.slug === slug)!;
  const { title, description } = s;
  return {
    title,
    description,
    alternates: { canonical: `/${slug}` },
    openGraph: {
      title,
      description,
      url: `/${slug}`,
      siteName: 'Stash Labs',
      locale: 'en_AU',
      type: 'website',
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Stash Labs: business systems for Western Sydney businesses' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/twitter-image'] },
  };
}
