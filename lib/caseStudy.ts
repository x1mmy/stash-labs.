// Case study copy. The pages, the homepage section and the agent Markdown all read it, so they never drift.
// Only real clients, only claims they've made or agreed to. Reviews are quoted as left on Google.

export const GOOGLE_REVIEWS = 'https://www.google.com/maps?cid=8019480308503402308';

type Pair = readonly [string, string];

export type CaseStudy = {
  slug: string;
  path: string;
  /** Service page that links here. */
  service: 'custom-software' | 'websites' | 'business-systems';
  client: string;
  kind: string;
  title: string;
  description: string;
  h1: string;
  summary: string;
  /** One line for links from service pages and the homepage. */
  teaser: string;
  facts: readonly Pair[];
  aboutLabel: string;
  about: string;
  problem: string;
  builtH2: string;
  builtIntro: string;
  built: readonly Pair[];
  builtOutro: string;
  link: { href: string; label: string };
  /** Client mark in /public, drawn in ink via a CSS mask. Name alone when missing. */
  mark?: string;
  /** The client's own pages, shown under About. */
  clientLinks?: readonly { href: string; label: string }[];
  results: readonly Pair[];
  quote?: { text: string; by: string };
  review?: { text?: string; by: string; stars: 5 };
  cta: { h2: string; body: string };
};

const TRIMS: CaseStudy = {
  slug: 'trims-fresh',
  path: '/case-studies/trims-fresh',
  service: 'custom-software',
  client: 'Trims Fresh, Merrylands',
  kind: 'Custom software',
  title: 'Case study: Trims Fresh, Merrylands | Stash Labs',
  description:
    'Stash Labs built TimeTally, a custom timesheet and payroll app, for Trims Fresh in Merrylands. A couple of hours back on payroll every week, with more accurate pay.',
  h1: 'A couple of hours back on payroll, every week.',
  summary:
    'Stash Labs built TimeTally, a custom timesheet and payroll app, for Trims Fresh in Merrylands. Cathy Trimboli now spends a couple of hours less on payroll at the end of every week, with fewer mistakes in staff hours.',
  teaser: 'How Trims Fresh got a couple of hours back on payroll every week',
  facts: [
    ['Client', 'Trims Fresh, Merrylands'],
    ['What we did', 'Custom software'],
    ['Result', 'A couple of hours back on payroll every week, with more accurate pay'],
  ],
  aboutLabel: 'About Trims Fresh',
  about:
    "Trims Fresh is a fresh food store in Merrylands, in Sydney's west. Cathy Trimboli looks after finance and payroll for the team, working alongside Yasmin Khanafer in management. December is the store's busiest time of year, which means more shifts and more hours to get right. One of our team used to work there, so we knew the Christmas rush first-hand.",
  problem:
    "At the end of every week, Cathy worked out each staff member's hours by hand before she could run payroll. It took hours, and every manual calculation was another chance for a mistake. A wrong number means someone gets paid the wrong amount, and that takes even more time to fix.",
  builtH2: 'TimeTally, built around how Trims runs its week.',
  builtIntro:
    'We built TimeTally around how Trims actually runs its week. Staff log their start and finish times on a phone or tablet with a 4-digit PIN, and TimeTally does the maths from there.',
  built: [
    ['Hours worked out automatically', "Each shift's hours are calculated as soon as it's saved."],
    ['Breaks taken off for you', 'Unpaid breaks come off based on the length of the shift.'],
    ['Weekend rates built in', 'Weekday, Saturday and Sunday rates are applied to the right days.'],
    ['One weekly view for payroll', "Cathy sees every staff member's hours and pay for the week in one place."],
  ],
  builtOutro:
    "TimeTally started as a custom build for Trims. It's now a product other businesses can sign up for too.",
  link: { href: 'https://www.timetally.com.au/', label: 'timetally.com.au' },
  clientLinks: [
    { href: 'https://www.instagram.com/trimsfreshmerrylands/', label: 'Instagram' },
    { href: 'https://share.google/Pkb6q5fSy7e0f39Or', label: 'Google' },
  ],
  results: [
    ['A couple of hours back every week', 'Payroll at the end of the week no longer starts with working out hours by hand.'],
    ['More accurate pay', "Hours and rates are calculated the same way every time, so there's less room for error."],
    ['An easy switch for staff', 'The team moved over to TimeTally without any problems, and we stayed on call for questions.'],
  ],
  quote: {
    text: "Overall it saves me a couple of hours at the end of the week when working out the payroll. But what's better than that is the accuracy now, and less chance of error than when I calculated hours manually like I used to.",
    by: 'Cathy Trimboli, Trims Fresh Merrylands',
  },
  review: {
    stars: 5,
    by: 'Yasmin Khanafer, management, Trims Fresh',
    text: 'Since changing over to the TimeTally system created by Stashlabs, our business has streamlined our payroll system and now save so much time in preparing for payroll. The system is accurate, easy to use and so much more efficient than our last payroll system. The boys at Stashlabs were also great to deal with in explaining the program and setting it all up. Our staff transitioned to this new program with ease and no problems whatsoever. The boys were also on call whenever we had a question or query. Highly recommend the payroll program created for us by Stashlabs, very professional.',
  },
  cta: {
    h2: "Got a job that's still done by hand?",
    body: "Payroll, timesheets, or something else that eats up your week? We build business systems, custom software and websites for businesses across Sydney. Book a free chat and we'll take a look.",
  },
};

const PRESTIGE: CaseStudy = {
  slug: 'prestige-event-collective',
  path: '/case-studies/prestige-event-collective',
  service: 'websites',
  client: 'Prestige Event Collective, Sydney',
  kind: 'Website',
  title: 'Case study: Prestige Event Collective, Sydney | Stash Labs',
  description:
    'Stash Labs designed and built the first website for Prestige Event Collective, a Sydney event and DJ business. Somewhere to send people, show the work and take enquiries.',
  h1: 'A first website, built to get seen and booked.',
  summary:
    "Prestige Event Collective runs DJ and event services across Sydney, but didn't have a website. We designed and built one that shows the work, answers the usual questions and takes enquiries, so Isaac has somewhere to send people when he's reaching out.",
  teaser: 'How Prestige Event Collective got its first website',
  facts: [
    ['Client', 'Prestige Event Collective, Sydney'],
    ['What we did', 'Website'],
    ['Result', 'A first website to send people to, with enquiries built in'],
  ],
  aboutLabel: 'About Prestige',
  about:
    'Prestige Event Collective delivers DJ, entertainment and event services across Sydney: weddings, engagements, corporate functions and private celebrations. Isaac runs the business.',
  problem:
    "Prestige had no website. When Isaac reached out to new clients, or someone heard about Prestige and went looking, there was nowhere to show the work, list what Prestige offers or take a booking enquiry.",
  builtH2: 'One site that shows the work and takes the booking.',
  builtIntro:
    'We designed and built the site from scratch, around what someone booking an event wants to see before they get in touch.',
  built: [
    ['The work up front', 'A gallery and video clips from real events, so people can see and hear what Prestige does.'],
    ['Everything Prestige offers', 'DJs, MCs, live music, lighting, effects and more, with sections for weddings, corporate and private events.'],
    ['An enquiry form that asks the right questions', 'Event type, date, location, guest numbers and budget arrive with every enquiry.'],
    ['Linked to the socials', 'Instagram, TikTok and Linktree all point back to one place.'],
  ],
  builtOutro: 'The site is live now.',
  link: { href: 'https://www.prestigeeventcollective.com.au/', label: 'prestigeeventcollective.com.au' },
  mark: '/clients/prestige-event-collective.png',
  results: [
    ['Somewhere to send people', 'Isaac has a link to share when he reaches out to new clients.'],
    ['Easier to find and check out', 'People who hear about Prestige can see the work and the services before they get in touch.'],
    ['A site Isaac is happy to share', 'He told us he loves how it looks, and thanked us for building it.'],
  ],
  review: { stars: 5, by: 'Isaac Barlow, Prestige Event Collective' },
  cta: {
    h2: 'No website yet, or one that sends nothing?',
    body: "We design and build websites for businesses across Sydney, with enquiries going straight into the tools you already use. Book a free chat and we'll take a look.",
  },
};

export const CASE_STUDIES = [TRIMS, PRESTIGE] as const;

export const caseStudyBySlug = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);
export const caseStudyForService = (service: string) => CASE_STUDIES.find((c) => c.service === service);
