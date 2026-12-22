export type Faq = [question: string, answer: string];

export const HOME_FAQ: Faq[] = [
  [
    'What does Stash Labs do?',
    'Stash Labs is three engineers from Western Sydney. We connect the business systems you already pay for, build custom software when nothing off the shelf fits, and design and build websites. Every job starts with a free Hours Check.',
  ],
  [
    'What is an Hours Check?',
    'A free visit, 90 minutes on site or 60 on a video call, where we watch how the work gets done. It ends with a written report that puts a dollar figure on the hours you lose to admin.',
  ],
  [
    'Where do you work?',
    "We're based in Western Sydney and come on site anywhere in Sydney. Hours Checks also run on a video call for businesses anywhere in Australia.",
  ],
  ['Do we have to switch software?', "Almost never. We work with what you've got."],
  [
    'What does it cost?',
    "The Hours Check and the written report are free. If you want something built, we quote a fixed price from the report. Half is paid to start and half once it's running smoothly.",
  ],
  [
    'How much does custom software cost for a small business?',
    'Builds start at $1,500 plus GST and usually run to about $3,000 plus GST, quoted as a fixed price before we start. After that, keeping it running is usually $250 to $350 a month plus GST, depending on what we build.',
  ],
  [
    'Do you build websites?',
    "Yes. We design and build websites for small businesses, and connect the enquiry form to the tools you already use. If those tools can't take it, we build a simple system that can, so nothing gets retyped.",
  ],
  ['What if something breaks later?', 'Our monthly support plans cover it.'],
  ['Who can see our data?', 'Everything runs in accounts you own. We never use personal logins.'],
];

export function faqJsonLd(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([name, text]) => ({
      '@type': 'Question',
      name,
      acceptedAnswer: { '@type': 'Answer', text },
    })),
  };
}
