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
  /** Hairline figure beside the hero. */
  figure: 'branches' | 'loupe' | 'query' | 'riffle';
  /** Common jobs the service covers, as [name, what happens]. */
  examples?: { h2: string; items: readonly (readonly [string, string])[] };
  /** Show another service's case study when this one has none of its own. */
  proofFrom?: string;
  /** One real job, as a diff: '-' steps the fix removes, '+' steps it adds. */
  job: {
    h2: string;
    title: string;
    caption: string;
    steps: readonly (readonly [' ' | '-' | '+', string])[];
  };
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
    figure: 'branches',
    job: {
      h2: 'Type it once.',
      title: 'A booked job, start to invoice',
      caption: 'A worked example, not a client.',
      steps: [
        [' ', 'Job booked in the calendar'],
        ['-', 'Typed again into the job sheet'],
        ['-', 'Typed again into Xero or MYOB to invoice'],
        ['-', 'Someone checks the three match at month end'],
        ['+', 'The job sheet and the invoice pick up the booking'],
        [' ', 'Invoice goes out'],
      ],
    },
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
    figure: 'loupe',
    job: {
      h2: 'Payroll, minus the maths.',
      title: 'Friday payroll at Trims Fresh',
      caption: 'From the Trims Fresh job.',
      steps: [
        [' ', 'Staff work their shifts'],
        ['-', 'Hours added up by hand from each timesheet'],
        ['-', 'Unpaid breaks worked out shift by shift'],
        ['-', 'Saturday and Sunday rates applied by hand'],
        ['+', 'Staff clock on and off with a 4-digit PIN'],
        ['+', 'Hours, breaks and weekend rates worked out as each shift is saved'],
        [' ', 'Totals go into payroll'],
      ],
    },
    faq: [
      [
        'How much does custom software cost for a small business?',
        'Builds start at $1,500 plus GST and usually run to about $3,000 plus GST, quoted as a fixed price before we start. After that, keeping it running is usually $250 to $350 a month plus GST, depending on what we build.',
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
    figure: 'query',
    job: {
      h2: 'From a search to a quote.',
      title: 'A new enquiry, start to quote',
      caption: 'A worked example, not a client.',
      steps: [
        [' ', 'Someone hears about your business'],
        ['-', 'Searches your name and finds only a social page'],
        ['-', 'Messages to ask if you are free'],
        ['-', 'Back and forth for the date, numbers and budget'],
        ['-', 'Details copied into your notes or a spreadsheet'],
        ['+', 'Finds your website and sees the work'],
        ['+', 'Fills in one enquiry form with what you need to quote'],
        ['+', 'The enquiry lands in the tools you already use'],
        [' ', 'You send the quote'],
      ],
    },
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
  {
    // The one page that says "automation": it is the word people search for. Everywhere else says business systems.
    slug: 'business-automation',
    name: 'Business automation',
    title: 'Business Automation Services, Western Sydney | Stash Labs',
    description:
      'Business automation services in Sydney. We set up your tools so quotes, invoices and timesheets stop being retyped. Builds from $1,500 plus GST.',
    h1: 'Business automation for Sydney small businesses.',
    intro:
      'Automation means the repeat admin gets done without someone remembering to do it. We come on site, find the jobs your team does by hand every week, and set up the tools you already pay for to do them.',
    points: [
      'Works with the software you already use',
      'Builds usually run from $1,500 to about $3,000 plus GST, quoted as a fixed price first',
      'Documented, and running in accounts you own',
    ],
    figure: 'riffle',
    proofFrom: 'custom-software',
    examples: {
      h2: 'What small businesses automate first.',
      items: [
        ['Quotes and follow-ups', 'An enquiry comes in and the details are ready to quote. If the customer goes quiet, a follow-up goes out.'],
        ['Invoicing', 'The job is marked done and the invoice is drafted from the details you already have, ready for someone to check.'],
        ['Chasing late payments', 'Reminders go out when an invoice is overdue, so nobody has to remember who still owes you.'],
        ['Timesheets and payroll', 'Staff clock on, and hours, breaks and weekend rates are worked out before payroll starts.'],
        ['New enquiries', 'A website form lands in the tool your team works from, not in one person\'s inbox.'],
        ['Weekly reports', 'The numbers you copy into a spreadsheet each week are pulled together for you.'],
        ['One place for your data', 'Jobs, customers and money tracked in one system, not across spreadsheets that never quite match.'],
        ['Google reviews', 'When a job is finished, the customer gets a message with your review link, so asking never gets forgotten.'],
      ],
    },
    job: {
      h2: 'Done, without the chasing.',
      title: 'A finished job, through to paid',
      caption: 'A worked example, not a client.',
      steps: [
        [' ', 'Job marked done'],
        ['-', 'Someone texts the office to say it is finished'],
        ['-', 'Invoice typed up from the job sheet'],
        ['-', 'Someone checks the bank to see who has paid'],
        ['-', 'Reminder written by hand, if anyone remembers'],
        ['+', 'Invoice drafted from the job, ready to check'],
        ['+', 'Reminder sent when the invoice is overdue'],
        [' ', 'You get paid'],
      ],
    },
    faq: [
      [
        'What is business automation?',
        'Setting up your software so a repeat job happens without someone doing it by hand. A finished job drafts its own invoice, or a late payer gets a reminder without anyone writing it.',
      ],
      [
        'How much does business automation cost?',
        'Builds start at $1,500 plus GST and usually run to about $3,000 plus GST, quoted as a fixed price before we start. After that, keeping it running is usually $250 to $350 a month plus GST, depending on what we set up.',
      ],
      [
        'What is the monthly fee for?',
        'Usually $250 to $350 a month plus GST, for keeping it running. We watch over what we set up, fix it when something stops working, and change it when the business changes.',
      ],
      ['Do we have to switch software?', "Almost never. We work with what you've got."],
      [
        'Which jobs should we automate first?',
        'The ones that happen every week and follow the same steps each time. The free Hours Check finds them and puts a dollar figure on each, so you start with the one worth the most.',
      ],
      [
        'Can our timesheets go straight into Xero?',
        'Yes. Xero lets other software create timesheets in its payroll, so approved hours can arrive as drafts for you to check. If a direct link is more than you need, we lay the totals out ready to copy across.',
      ],
      [
        'Will automation replace our staff?',
        'That is not what we set it up for. It takes the retyping and chasing off the people you have, so they can get on with the work.',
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
