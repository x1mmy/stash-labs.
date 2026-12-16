import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { BookSection } from '@/components/BookForm';
import { MobileBookBar } from '@/components/MobileBookBar';
import { faqJsonLd } from '@/lib/faq';
import { QUESTIONS, questionBySlug } from '@/lib/questions';
import { SERVICES } from '@/lib/services';
import { caseStudyForService } from '@/lib/caseStudy';

export const dynamicParams = false;
export const generateStaticParams = () => QUESTIONS.map(({ slug }) => ({ slug }));

type Props = { params: { slug: string } };

export function generateMetadata({ params }: Props): Metadata {
  const x = questionBySlug(params.slug);
  if (!x) return {};
  const { title, description, path } = x;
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
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: x.q }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/twitter-image'] },
  };
}

const NAV = [
  { href: '/questions', label: 'Questions' },
  { href: '/#work', label: 'Our work' },
  { href: '/#how', label: 'How we work' },
];

export default function QuestionPage({ params }: Props) {
  const x = questionBySlug(params.slug);
  if (!x) notFound();
  const service = SERVICES.find((s) => s.slug === x.service)!;
  const caseStudy = caseStudyForService(x.service);
  const others = QUESTIONS.filter((o) => o.slug !== x.slug);
  const fullAnswer = [x.answer, ...x.sections.flatMap((s) => s.body)].join(' ');
  return (
    <>
      <SiteHeader logoHref="/" links={NAV} />
      <main>
        <article>
          <header id="top" data-plate="bg" className="border-b border-line">
            <div className="shell flex max-w-[980px] flex-col gap-7 py-[clamp(56px,7vw,96px)]">
              <a href="/questions" className="w-fit font-mono text-xs uppercase tracking-[.08em] text-ink-2 hover:text-ink">
                ← All questions
              </a>
              <h1 className="m-0 text-balance font-display text-[clamp(34px,4.4vw,56px)] font-medium leading-[1.06] tracking-[-.035em]">
                {x.q}
              </h1>
              <p className="m-0 max-w-[60ch] border-l-2 border-accent pl-5 text-pretty text-[clamp(18px,1.6vw,21px)] leading-[1.5] text-ink">
                {x.answer}
              </p>
            </div>
          </header>

          <div data-plate="surface" className="border-b border-line bg-surface">
            <div className="shell grid grid-cols-[minmax(0,1fr)_minmax(0,300px)] items-start gap-[clamp(32px,6vw,96px)] py-[clamp(56px,7vw,96px)] max-[860px]:grid-cols-1">
              <div className="flex max-w-[64ch] flex-col gap-12">
                {x.sections.map((s) => (
                  <section key={s.h2} className="flex flex-col gap-4">
                    <h2 className="m-0 text-balance font-display text-[clamp(24px,2.4vw,32px)] font-medium leading-[1.15] tracking-[-.02em]">
                      {s.h2}
                    </h2>
                    {s.body.map((p) => (
                      <p key={p} className="m-0 text-pretty text-[17px] leading-[1.65] text-ink-2">
                        {p}
                      </p>
                    ))}
                  </section>
                ))}
              </div>
              <aside className="sticky top-24 flex flex-col gap-6 border-t border-line-strong pt-5 max-[860px]:static">
                <div className="flex flex-col gap-2">
                  <span className="text-[15px] text-ink-2">Where this leads</span>
                  <a href={`/${service.slug}`} className="font-display text-[22px] font-medium leading-tight text-ink hover:text-accent">
                    {service.name} →
                  </a>
                  <p className="m-0 text-[15px] text-ink-2">{service.description}</p>
                </div>
                {caseStudy && (
                  <a href={caseStudy.path} className="border-b border-accent pb-[3px] font-mono text-xs uppercase leading-[1.6] tracking-[.06em] text-ink hover:text-accent">
                    {caseStudy.teaser} →
                  </a>
                )}
                <a
                  href="#book"
                  className="cta inline-flex w-fit items-center gap-3 rounded-[2px] bg-accent px-5 py-3.5 text-[15px] font-semibold text-accent-ink"
                >
                  Book a free Hours Check <span aria-hidden="true">→</span>
                </a>
              </aside>
            </div>
          </div>
        </article>

        <nav aria-label="More questions" data-plate="bg" className="border-b border-line">
          <div className="shell py-[clamp(56px,7vw,96px)]">
            <h2 className="m-0 mb-6 font-display text-[clamp(24px,2.4vw,32px)] font-medium tracking-[-.02em]">More questions</h2>
            <ul className="m-0 grid list-none grid-cols-2 gap-x-[clamp(24px,4vw,64px)] p-0 max-[760px]:grid-cols-1">
              {others.map((o) => (
                <li key={o.slug} className="border-t border-line">
                  <a href={o.path} className="flex justify-between gap-4 py-4 text-ink hover:text-accent">
                    <span>{o.q}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <BookSection />
      </main>
      <SiteFooter />
      <MobileBookBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd([[x.q, fullAnswer]])) }}
      />
    </>
  );
}
