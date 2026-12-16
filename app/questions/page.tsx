import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { BookSection } from '@/components/BookForm';
import { MobileBookBar } from '@/components/MobileBookBar';
import { faqJsonLd } from '@/lib/faq';
import { QUESTIONS } from '@/lib/questions';

const title = 'Questions About Business Software and Websites in Sydney | Stash Labs';
const description =
  'Straight answers on what custom software and websites cost, switching software, support and data, from three engineers in Western Sydney.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/questions' },
  openGraph: {
    title,
    description,
    url: '/questions',
    siteName: 'Stash Labs',
    locale: 'en_AU',
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Stash Labs questions' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/twitter-image'] },
};

const NAV = [
  { href: '/#work', label: 'Our work' },
  { href: '/#how', label: 'How we work' },
];

export default function QuestionsPage() {
  return (
    <>
      <SiteHeader logoHref="/" links={NAV} />
      <main>
        <section id="top" data-plate="bg" className="border-b border-line">
          <div className="shell flex flex-col gap-6 py-[clamp(56px,7vw,96px)]">
            <h1 className="m-0 max-w-[16ch] text-balance font-display text-[clamp(36px,4.8vw,62px)] font-medium leading-[1.04] tracking-[-.035em]">
              The questions people ask first<span className="text-accent">.</span>
            </h1>
            <p className="m-0 max-w-[52ch] text-pretty text-[clamp(17px,1.4vw,19px)] text-ink-2">
              Straight answers from three engineers in Western Sydney, on site anywhere in Sydney.
            </p>
          </div>
        </section>
        <section data-plate="surface" className="border-b border-line bg-surface">
          <div className="shell py-[clamp(40px,5vw,72px)]">
          <ol className="m-0 list-none p-0">
            {QUESTIONS.map((x) => (
              <li key={x.slug} className="border-t border-line first:border-t-0">
                <a
                  href={x.path}
                  className="group grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-x-[clamp(24px,5vw,80px)] gap-y-2 py-7 max-[860px]:grid-cols-1"
                >
                  <h2 className="m-0 text-balance font-display text-[clamp(20px,2vw,26px)] font-medium leading-[1.2] tracking-[-.015em] text-ink group-hover:text-accent">
                    {x.q}
                  </h2>
                  <p className="m-0 text-ink-2">{x.answer}</p>
                </a>
              </li>
            ))}
          </ol>
          </div>
        </section>
        <BookSection />
      </main>
      <SiteFooter />
      <MobileBookBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(QUESTIONS.map((x) => [x.q, x.answer]))) }}
      />
    </>
  );
}
