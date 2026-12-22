/**
 * Long answers to the questions people ask before they book. One page each at /questions/<slug>,
 * linked from the short FAQ answers on the home and service pages. Facts only, no promises. Prices are the range Zimraan set in Dec 2026.
 */
export type Question = {
  slug: string;
  path: string;
  /** The question as people type it. The page's h1. */
  q: string;
  title: string;
  description: string;
  /** Two or three sentences that answer it outright. Shown first, and quoted by search and AI answers. */
  answer: string;
  sections: readonly { h2: string; body: readonly string[] }[];
  /** The service the answer leads to. */
  service: 'business-systems' | 'custom-software' | 'websites' | 'business-automation';
  /** Short FAQ questions elsewhere on the site that this page answers in full. */
  asked: readonly string[];
};

const q = (x: Omit<Question, 'path'>): Question => ({ ...x, path: `/questions/${x.slug}` });

export const QUESTIONS: readonly Question[] = [
  q({
    slug: 'custom-software-cost',
    q: 'How much does custom software cost for a small business in Sydney?',
    title: 'How Much Does Custom Software Cost for a Small Business? | Stash Labs',
    description:
      'Builds usually run from $1,500 to about $3,000, then $250 to $350 a month, all plus GST. What sets the price, and how to know it is worth it.',
    answer:
      'Our builds start at $1,500 and usually run to about $3,000, then $250 to $350 a month to keep it running, all plus GST. Where you land depends on what the software has to do. We quote a fixed price in writing, so you know the cost before anything is built.',
    sections: [
      {
        h2: 'What sets the price',
        body: [
          'Most of the cost is in how many steps the software takes over and how many other tools it has to talk to. A screen that replaces one paper form is a small job. Something that takes a timesheet, works out breaks and weekend rates, and hands totals to payroll is bigger.',
          'Software that fits one job your team does every day is usually smaller than people expect. It does that one job, connects to the tools you already run, and leaves everything else alone.',
        ],
      },
      {
        h2: 'What the monthly fee covers',
        body: [
          'Usually $250 to $350 a month plus GST. We keep it running, fix it when something stops working and change it when the business changes. The fee depends on how much we set up and how many tools it connects, so we put it in the same written quote as the build.',
        ],
      },
      {
        h2: 'Why we quote a fixed price',
        body: [
          'An hourly rate puts the risk on you. We quote one fixed price from the Hours Check report, before we start. Half is paid to start and half once it is running smoothly.',
          'The price covers the build, the documentation and training your team to use it.',
        ],
      },
      {
        h2: 'How to know it is worth it',
        body: [
          'Compare the quote with what the job costs you now. The Hours Check report puts a dollar figure on the hours lost to it each year, so the sum is in front of you.',
          'At Trims Fresh in Merrylands, payroll meant adding up timesheets by hand every Friday. Staff now clock on with a PIN and the hours, breaks and weekend rates are worked out as each shift is saved. Cathy Trimboli, who runs payroll, gets a couple of hours back at the end of every week.',
        ],
      },
    ],
    service: 'custom-software',
    asked: [
      'How much does custom software cost for a small business?',
      'What does it cost?',
      'How much does business automation cost?',
    ],
  }),
  q({
    slug: 'when-is-custom-software-worth-it',
    q: 'When is custom software worth it for a small business?',
    title: 'When Is Custom Software Worth It? | Stash Labs',
    description:
      'Off-the-shelf app or custom software? The signs a Sydney small business has outgrown the apps it can buy, and how to check before spending anything.',
    answer:
      'When the same job eats hours every week and no off-the-shelf app fits the way your team does it. If an app you can buy does the job, use it. If you are bending the business to fit the app, or retyping between apps, custom software usually pays for itself.',
    sections: [
      {
        h2: 'Signs you have outgrown the apps you can buy',
        body: [
          'The same information is typed into two or three places. Someone works out pay, rates or totals by hand because the app cannot. There is a spreadsheet only one person understands, and the business stalls when they are away.',
          'None of these means you need a big new system. Often the fix is connecting what you already pay for. Custom software comes in when nothing you can buy does the job.',
        ],
      },
      {
        h2: 'When an app you can buy is the better answer',
        body: [
          'If a well-known app already does the job the way your team works, buying it is cheaper and faster than building. The Hours Check report will point to it. We would rather connect what you have than build something you do not need.',
        ],
      },
      {
        h2: 'Check it before you spend anything',
        body: [
          'The free Hours Check maps one job step by step and puts a dollar figure on the hours it costs. You see what the fix is worth before you decide to build anything.',
        ],
      },
    ],
    service: 'custom-software',
    asked: ['When is custom software worth it?'],
  }),
  q({
    slug: 'timesheets-into-xero',
    q: 'How do we get timesheets into Xero without retyping them?',
    title: 'Get Timesheets Into Xero Without Retyping | Stash Labs',
    description:
      'Two ways to stop typing staff hours into Xero payroll: a direct link that creates draft timesheets, or totals laid out ready to copy. How to pick one.',
    answer:
      'Collect the hours digitally, then send them to Xero through a direct link. Xero lets other software create timesheets in its payroll, so hours can arrive as drafts for you to check. For a small team, a clean summary you copy across can be enough.',
    sections: [
      {
        h2: 'Start with how the hours are collected',
        body: [
          'If hours start on paper or in a text message, someone has to type them at least once. Staff clocking on and off from a phone or a shared tablet fixes that first. The hours, breaks and weekend rates can then be worked out before anything goes near Xero.',
          'That is the part we built for Trims Fresh in Merrylands. Staff clock on with a PIN, and Cathy Trimboli, who runs payroll, gets a couple of hours back at the end of every week.',
        ],
      },
      {
        h2: 'Option one: a direct link to Xero',
        body: [
          'The timesheet system sends each person\'s hours to Xero payroll as a draft timesheet. Each person and each pay rate has to be matched to the right one in Xero, which is done once when it is set up.',
          'Someone still checks the drafts before the pay run. The typing goes, the check stays.',
        ],
      },
      {
        h2: 'Option two: totals ready to copy',
        body: [
          'One screen shows each person\'s ordinary, Saturday and Sunday hours for the pay period, in the order you enter them. You copy the totals into Xero.',
          'It costs less to build and there is less to look after. With a handful of staff it may be all you need.',
        ],
      },
      {
        h2: 'Which one to pick',
        body: [
          'It comes down to how many people you pay and how often. The free Hours Check times how long payroll takes you now, so you can compare that with the cost of the fix. If a timesheet app you can buy already links to Xero and suits your team, the report will say so.',
        ],
      },
    ],
    service: 'business-automation',
    asked: ['Can our timesheets go straight into Xero?'],
  }),
  q({
    slug: 'do-we-have-to-switch-software',
    q: 'Do we have to switch software to fix our admin?',
    title: 'Do We Have to Switch Software to Fix Our Admin? | Stash Labs',
    description:
      'Most admin problems in small businesses come from tools that do not share information, not from the tools themselves. How connecting them works.',
    answer:
      "Almost never. Most admin pain comes from tools that don't talk to each other, so your team fills the gaps by retyping. We connect the software you already pay for, so a job, client or timesheet entered once shows up everywhere it is needed.",
    sections: [
      {
        h2: 'Why switching rarely fixes it',
        body: [
          'A new platform means moving your data, retraining everyone and paying for another subscription, and the gaps between tools often come back. Your team already knows the software you run.',
        ],
      },
      {
        h2: 'What connecting your systems looks like',
        body: [
          'Take a booked job. Today it might be typed into the calendar, again into a job sheet, and again into your accounting software to invoice, with someone checking the three match at month end. Connected, the job sheet and the invoice pick up the booking. It is typed once.',
          'Where two tools cannot share information, we build the small piece in between. You keep the tools your team knows.',
        ],
      },
      {
        h2: 'When we would suggest a change',
        body: [
          'If a tool is costing more than it saves, or nobody uses it, the Hours Check report will say so. That is a suggestion, not a condition of working with us.',
        ],
      },
    ],
    service: 'business-systems',
    asked: ['Do we have to switch software?'],
  }),
  q({
    slug: 'what-is-an-hours-check',
    q: 'What is an Hours Check?',
    title: 'What Is an Hours Check? A Free Admin Review | Stash Labs',
    description:
      'A free visit, 90 minutes on site anywhere in Sydney or 60 minutes on a video call, that ends with a written report putting a dollar figure on the hours lost to admin.',
    answer:
      'A free visit where we watch how the work gets done: 90 minutes on site anywhere in Sydney, or 60 minutes on a video call anywhere in Australia. It ends with a written report that shows where the hours go, which tools need connecting, and what fixing it is worth in dollars.',
    sections: [
      {
        h2: 'What happens on the day',
        body: [
          'We sit with the people who do the work and follow one job from start to finish. Where it gets typed, retyped, checked and chased. We are there to watch, not to sell.',
        ],
      },
      {
        h2: 'What the report tells you',
        body: [
          'Where your hours go, which tools need connecting, and a dollar figure on the time lost each year. If there is a fix worth building, the report says what it is.',
        ],
      },
      {
        h2: 'What it costs',
        body: [
          'Nothing, and there is no obligation. If you want something built, we quote a fixed price from the report. Half is paid to start and half once it is running smoothly. If you do not, you keep the report.',
        ],
      },
    ],
    service: 'business-systems',
    asked: ['What is an Hours Check?', 'How do you find what to connect?'],
  }),
  q({
    slug: 'on-site-sydney',
    q: 'Do you come on site in Parramatta, Merrylands and the rest of Sydney?',
    title: 'Business Software and Websites, On Site Anywhere in Sydney | Stash Labs',
    description:
      'Stash Labs is three engineers from Western Sydney. We come on site anywhere in Sydney, from Parramatta and Merrylands to the city, and run video calls Australia-wide.',
    answer:
      "Yes. We're three engineers from Western Sydney and we come on site anywhere in Sydney, Parramatta and Merrylands included. Businesses outside Sydney get the same Hours Check on a video call, anywhere in Australia.",
    sections: [
      {
        h2: 'Why we come to you',
        body: [
          'You cannot see where the hours go from a sales call. We sit with your team, watch how the work really gets done, and map it. That is the Hours Check: 90 minutes on site, free.',
        ],
      },
      {
        h2: 'Work close to home',
        body: [
          'Trims Fresh in Merrylands used to add up timesheets by hand every Friday. We built them TimeTally, digital timesheets where staff clock on with a PIN and breaks and weekend rates are worked out for them.',
          'Prestige Event Collective had no website. We built their first one, so there is somewhere to send people and a way to enquire.',
        ],
      },
      {
        h2: 'Outside Sydney',
        body: [
          'The Hours Check also runs as a 60-minute video call for businesses anywhere in Australia. The build, the documentation and the support work the same way.',
        ],
      },
    ],
    service: 'business-systems',
    asked: ['Where do you work?'],
  }),
  q({
    slug: 'small-business-website',
    q: 'What does a small business website cost, and what do you get?',
    title: 'Small Business Website Cost in Sydney | Stash Labs',
    description:
      'How Stash Labs prices a small business website, what is included, and why the enquiry form connects to the tools you already use.',
    answer:
      "We quote a fixed price in writing before we build anything, so you know the cost up front. Half is paid to start and half once it's running smoothly. You get a site we design, build and can support, with the enquiry form connected to the tools you already use.",
    sections: [
      {
        h2: 'What sets the price',
        body: [
          'The number of pages, what the enquiry form has to collect, and where the enquiries need to go. A site with a gallery and a contact form is smaller than one that books jobs straight into your system.',
        ],
      },
      {
        h2: 'What you get',
        body: [
          'A site set up so Google can read it properly, with your work up front and one enquiry form that asks what you need to quote. The form sends enquiries into the tools you already use. If those tools cannot take it, we build a simple system that can, so nothing gets retyped.',
          'We help with SEO after launch too. Nobody can promise a ranking, so we do not.',
        ],
      },
      {
        h2: 'If you already have a site',
        body: [
          "We'll look at what you have, but we usually rebuild it. We don't look after WordPress or website-builder sites, so you end up with a site we built and can support.",
          'Prestige Event Collective came to us with no website at all. We built their first one so there is somewhere to send people, and Isaac is happy to share it.',
        ],
      },
    ],
    service: 'websites',
    asked: ['Do you build websites?', 'What does a website cost?', 'Can you take over our existing website?'],
  }),
  q({
    slug: 'what-if-something-breaks',
    q: 'What happens if our software breaks after it is built?',
    title: 'What Happens If Custom Software Breaks? Support Plans | Stash Labs',
    description:
      'Who fixes custom software after launch, what monthly support covers, and how a Sydney small business avoids being stuck with one developer.',
    answer:
      'We stay on. Our monthly support plans cover fixes and changes as the business grows. Everything we build is documented and handed over, so you are never stuck with us.',
    sections: [
      {
        h2: 'What support covers',
        body: [
          'Fixes when something stops working, and changes when the business does: a new pay rate, a new service, a new person who needs access. We built it, so we already know how it works.',
        ],
      },
      {
        h2: 'Not locked in',
        body: [
          'It runs in accounts you own, it is documented, and your team is trained to use it. If you ever want someone else to look after it, they can pick it up.',
        ],
      },
    ],
    service: 'custom-software',
    asked: ['What if something breaks later?', 'What happens after it is built?'],
  }),
  q({
    slug: 'who-owns-our-data',
    q: 'Who owns the software and data you build for us?',
    title: 'Who Owns Our Software and Data? | Stash Labs',
    description:
      'Everything Stash Labs builds runs in accounts the business owns. No personal logins, documented and handed over.',
    answer:
      'You do. Everything runs in accounts your business owns, and we never use personal logins. It is documented and handed over, so the software and the data stay yours whoever looks after it.',
    sections: [
      {
        h2: 'Accounts in your name',
        body: [
          'What we build, and the tools we connect it to, are set up in your business’s own accounts, not ours.',
        ],
      },
      {
        h2: 'Why it matters',
        body: [
          'When software lives in a developer’s personal account, the business is stuck with them. We set it up so that never happens.',
        ],
      },
    ],
    service: 'business-systems',
    asked: ['Who can see our data?'],
  }),
];

export const questionBySlug = (slug: string) => QUESTIONS.find((x) => x.slug === slug);

/** The long-answer page for a short FAQ question, if there is one. */
export const questionFor = (asked: string) => QUESTIONS.find((x) => x.asked.includes(asked));
