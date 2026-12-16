import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { BookSection } from '@/components/BookForm';
import { MobileBookBar } from '@/components/MobileBookBar';
import { EnquiryMock, GoogleReview, TimesheetMock } from '@/components/landing/Home';
import { CASE_STUDIES, caseStudyBySlug } from '@/lib/caseStudy';

export const dynamicParams = false;
export const generateStaticParams = () => CASE_STUDIES.map(({ slug }) => ({ slug }));

type Props = { params: { slug: string } };

export function generateMetadata({ params }: Props): Metadata {
  const c = caseStudyBySlug(params.slug);
  if (!c) return {};
  const { title, description, path } = c;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: 'Stash Labs',
      locale: 'en_AU',
      type: 'article',
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: `Stash Labs case study: ${c.client}` }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/twitter-image'] },
  };
}

const VISUAL: Record<string, () => JSX.Element> = {
  'trims-fresh': TimesheetMock,
  'prestige-event-collective': EnquiryMock,
};

const NAV = [
  { href: '/#how', label: 'How we work' },
  { href: '/#work', label: 'Our work' },
  { href: '/#products', label: 'Products' },
];

const label = 'mb-5 font-mono text-xs uppercase tracking-[.08em] text-ink-2';
const h2 =
  'm-0 max-w-[20ch] text-balance font-display text-[clamp(26px,3vw,40px)] font-medium leading-[1.1] tracking-[-.025em]';
const body = 'm-0 max-w-[56ch] text-pretty text-[clamp(17px,1.4vw,19px)] text-ink-2';

function Points({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <ul className="m-0 flex list-none flex-col border-b border-line p-0">
      {items.map(([head, detail]) => (
        <li key={head} className="flex gap-3 border-t border-line py-4">
          <span aria-hidden="true" className="text-accent">→</span>
          <span>
            <strong className="font-medium text-ink">{head}.</strong>{' '}
            <span className="text-ink-2">{detail}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Page({ params }: Props) {
  const c = caseStudyBySlug(params.slug);
  if (!c) notFound();
  const Visual = VISUAL[c.slug];

  return (
    <>
      <SiteHeader logoHref="/" links={NAV} />
      <main>
        <article>
          <section id="top" data-plate="bg" className="border-b border-line">
            <div className="shell flex max-w-[900px] flex-col gap-7 py-[clamp(56px,8vw,112px)]">
              <div className="font-mono text-xs uppercase tracking-[.08em] text-ink-2">
                Case study · {c.kind}
              </div>
              <h1 className="m-0 text-balance font-display text-[clamp(36px,5vw,64px)] font-medium leading-[1.04] tracking-[-.035em]">
                {c.h1.replace(/\.$/, '')}
                <span className="text-accent">.</span>
              </h1>
              <p className={body}>{c.summary}</p>
              <dl className="m-0 grid grid-cols-3 border-y border-line-strong max-[760px]:grid-cols-1">
                {c.facts.map(([term, value], i) => (
                  <div
                    key={term}
                    className={`flex flex-col gap-1.5 py-4 pr-4 ${i > 0 ? 'border-l border-line pl-4 max-[760px]:border-l-0 max-[760px]:border-t max-[760px]:pl-0' : ''}`}
                  >
                    <dt className="font-mono text-[11.5px] uppercase tracking-[.08em] text-ink-3">{term}</dt>
                    <dd className="m-0 text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section data-plate="surface" className="border-b border-line bg-surface">
            <div className="shell grid max-w-[900px] grid-cols-2 gap-[clamp(32px,5vw,64px)] py-[clamp(56px,7vw,96px)] max-[760px]:grid-cols-1">
              <div>
                <div className={label}>{c.aboutLabel}</div>
                <p className={body}>{c.about}</p>
                {c.clientLinks && (
                  <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-[.06em]">
                    {c.clientLinks.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-b border-line-strong pb-0.5 text-ink-2 hover:text-ink"
                      >
                        {c.client.split(',')[0]} on {l.label} ↗
                      </a>
                    ))}
                  </p>
                )}
              </div>
              <div>
                <div className={label}>The problem</div>
                <p className={body}>{c.problem}</p>
              </div>
            </div>
          </section>

          <section id="built" data-plate="bg" className="border-b border-line">
            <div className="shell grid max-w-[900px] grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] items-start gap-[clamp(32px,5vw,72px)] py-[clamp(56px,7vw,96px)] max-[860px]:grid-cols-1">
              <div className="flex flex-col gap-6">
                <div className={label}>What we built</div>
                <h2 className={h2}>{c.builtH2}</h2>
                <p className={body}>{c.builtIntro}</p>
                <Points items={c.built} />
                <p className={body}>
                  {c.builtOutro}{' '}
                  <a
                    href={c.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-b border-line-strong text-ink hover:border-ink"
                  >
                    {c.link.label} ↗
                  </a>
                </p>
              </div>
              {Visual && (
                <div aria-hidden="true" className="sticky top-24 max-[860px]:static">
                  <Visual />
                </div>
              )}
            </div>
          </section>

          <section data-plate="surface" className="border-b border-line bg-surface">
            <div className="shell flex max-w-[900px] flex-col gap-10 py-[clamp(56px,7vw,96px)]">
              <div>
                <div className={label}>The results</div>
                <Points items={c.results} />
              </div>
              {c.quote && (
                <figure className="m-0 flex flex-col gap-5 border-l-2 border-accent pl-[clamp(20px,3vw,36px)]">
                  <blockquote className="m-0 text-balance font-display text-[clamp(22px,2.6vw,34px)] font-medium leading-[1.25] tracking-[-.015em] text-ink">
                    “{c.quote.text}”
                  </blockquote>
                  <figcaption className="font-mono text-xs uppercase tracking-[.08em] text-ink-2">
                    {c.quote.by}
                  </figcaption>
                </figure>
              )}
              {c.review && <GoogleReview review={c.review} />}
            </div>
          </section>

          <section data-plate="bg" className="border-b border-line">
            <div className="shell flex max-w-[900px] flex-col gap-6 py-[clamp(56px,7vw,96px)]">
              <h2 className={h2}>{c.cta.h2}</h2>
              <p className={body}>{c.cta.body}</p>
              <a
                href="#book"
                className="cta inline-flex w-fit items-center gap-3 rounded-[2px] bg-accent px-6 py-4 text-base font-semibold text-accent-ink"
              >
                Book a free chat <span aria-hidden="true">→</span>
              </a>
            </div>
          </section>
        </article>
        <BookSection />
      </main>
      <SiteFooter />
      <MobileBookBar />
    </>
  );
}
