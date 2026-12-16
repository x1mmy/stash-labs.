import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { BookSection } from '@/components/BookForm';
import { MobileBookBar } from '@/components/MobileBookBar';
import { faqJsonLd } from '@/lib/faq';
import { SERVICES, type Service } from '@/lib/services';
import { caseStudyForService } from '@/lib/caseStudy';

export { serviceMetadata } from '@/lib/services';

const NAV = [
  { href: '/#how', label: 'How we work' },
  { href: '#faq', label: 'FAQ' },
];

export function ServicePage({ slug }: { slug: string }) {
  const s: Service = SERVICES.find((x) => x.slug === slug)!;
  const caseStudy = caseStudyForService(slug);
  return (
    <>
      <SiteHeader logoHref="/" links={NAV} />
      <main>
        <section id="top" data-plate="bg" className="border-b border-line">
          <div className="shell flex max-w-[900px] flex-col gap-7 py-[clamp(56px,8vw,112px)]">
            <div className="font-mono text-xs uppercase tracking-[.08em] text-ink-2">
              {s.name} · Western Sydney engineers, on site
            </div>
            <h1 className="m-0 text-balance font-display text-[clamp(36px,5vw,64px)] font-medium leading-[1.04] tracking-[-.035em]">
              {s.h1.replace(/\.$/, '')}
              <span className="text-accent">.</span>
            </h1>
            <p className="m-0 max-w-[56ch] text-pretty text-[clamp(17px,1.4vw,19px)] text-ink-2">
              {s.intro}
            </p>
            <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[clamp(16px,1.3vw,18px)]">
              {s.points.map((p) => (
                <li key={p} className="flex gap-2.5">
                  <span aria-hidden="true" className="text-accent">→</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            {caseStudy && (
              <a
                href={caseStudy.path}
                className="flex w-fit flex-col gap-1 border-l-2 border-accent pl-4 text-ink hover:text-accent"
              >
                <span className="font-mono text-xs uppercase tracking-[.08em] text-ink-2">See it in action</span>
                <span>{caseStudy.teaser} →</span>
              </a>
            )}
            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#book"
                className="cta inline-flex items-center gap-3 rounded-[2px] bg-accent px-6 py-4 text-base font-semibold text-accent-ink"
              >
                Show me my lost hours, free <span aria-hidden="true">→</span>
              </a>
              <a
                href="/hours-check"
                className="border-b border-line-strong pb-0.5 font-mono text-xs uppercase tracking-[.06em] text-ink-2 hover:text-ink"
              >
                What the Hours Check is
              </a>
            </div>
          </div>
        </section>
        <section id="faq" data-plate="surface" className="border-b border-line bg-surface">
          <div className="shell max-w-[900px] py-[clamp(56px,7vw,96px)]">
            <div className="mb-5 font-mono text-xs uppercase tracking-[.08em] text-ink-2">Questions</div>
            <div className="flex flex-col border-b border-line">
              {s.faq.map(([q, a]) => (
                <div key={q} className="border-t border-line py-[22px]">
                  <h2 className="m-0 mb-1.5 font-display text-[clamp(19px,1.8vw,23px)] font-medium leading-[1.25] tracking-[-.01em]">
                    {q}
                  </h2>
                  <p className="m-0 text-ink-2">{a}</p>
                </div>
              ))}
            </div>
            <p className="m-0 mt-8 text-ink-2">
              Also see{' '}
              {SERVICES.filter((x) => x.slug !== s.slug).map((x, i) => (
                <span key={x.slug}>
                  {i > 0 && ' and '}
                  <a href={`/${x.slug}`} className="border-b border-line-strong text-ink hover:border-ink">
                    {x.name.toLowerCase()}
                  </a>
                </span>
              ))}
              .
            </p>
          </div>
        </section>
        <BookSection />
      </main>
      <SiteFooter />
      <MobileBookBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(s.faq)) }}
      />
    </>
  );
}
