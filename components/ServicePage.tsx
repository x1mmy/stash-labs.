import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { BookSection } from '@/components/BookForm';
import { MobileBookBar } from '@/components/MobileBookBar';
import { FigureFrame } from '@/components/HairlineFigure';
import { faqJsonLd } from '@/lib/faq';
import { SERVICES, type Service } from '@/lib/services';
import { caseStudyForService } from '@/lib/caseStudy';
import { questionFor } from '@/lib/questions';

export { serviceMetadata } from '@/lib/services';

const NAV = [
  { href: '/#how', label: 'How we work' },
  { href: '/#work', label: 'Our work' },
  { href: '#faq', label: 'FAQ' },
];

const FIGURE_LABEL: Record<Service['figure'], string> = {
  branches: 'A commit graph: the tools you already pay for, patched together',
  loupe: 'A magnifying glass over one job',
  riffle: 'A box of index cards flicking past: the paperwork nobody has to do by hand',
  query: 'A question mark that turns toward you, like someone searching',
};

const h2 =
  'm-0 max-w-[18ch] text-balance font-display text-[clamp(30px,3.6vw,48px)] font-medium leading-[1.06] tracking-[-.03em]';

/** The job as a diff. Removed steps are <del>, new steps are <ins>, so screen readers hear the change too. */
function JobDiff({ job }: { job: Service['job'] }) {
  const gone = job.steps.filter(([m]) => m === '-').length;
  const added = job.steps.filter(([m]) => m === '+').length;
  return (
    <figure className="m-0 flex flex-col gap-3">
      <div className="border border-line-strong bg-surface font-mono text-[13px] leading-[1.5]">
        <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-line-strong px-4 py-3 text-[11.5px] uppercase tracking-[.06em] text-ink-2">
          <span>{job.title}</span>
          <span className="tabular-nums">
            <span className="text-ink-3">−{gone}</span> <span className="text-accent">+{added}</span>
          </span>
        </div>
        <ol className="m-0 list-none p-0 py-1.5">
          {job.steps.map(([mark, text]) => (
            <li
              key={text}
              className={`grid grid-cols-[28px_minmax(0,1fr)] gap-2 px-4 py-[7px] ${mark === '+' ? 'bg-[color-mix(in_srgb,var(--accent)_8%,transparent)]' : ''}`}
            >
              <span aria-hidden="true" className={mark === '+' ? 'text-accent' : 'text-ink-3'}>
                {mark === ' ' ? '' : mark === '-' ? '−' : '+'}
              </span>
              {mark === '-' ? (
                <del className="text-ink-3">{text}</del>
              ) : mark === '+' ? (
                <ins className="text-ink no-underline">{text}</ins>
              ) : (
                <span className="text-ink-2">{text}</span>
              )}
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="font-mono text-[11.5px] text-ink-3">{job.caption}</figcaption>
    </figure>
  );
}

export function ServicePage({ slug }: { slug: string }) {
  const s: Service = SERVICES.find((x) => x.slug === slug)!;
  const caseStudy = caseStudyForService(s.proofFrom ?? slug);
  const proof = caseStudy?.quote?.text ?? caseStudy?.summary;
  return (
    <>
      <SiteHeader logoHref="/" links={NAV} />
      <main>
        <section id="top" data-plate="bg" className="border-b border-line">
          <div className="shell grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-center gap-[clamp(32px,5vw,80px)] py-[clamp(56px,7vw,96px)] max-[860px]:grid-cols-1">
            <div className="flex flex-col gap-7">
              <div className="font-mono text-xs uppercase tracking-[.08em] text-ink-2">
                {s.name} · Sydney engineers, on site
              </div>
              <h1 className="m-0 text-balance font-display text-[clamp(36px,4.8vw,62px)] font-medium leading-[1.04] tracking-[-.035em]">
                {s.h1.replace(/\.$/, '')}
                <span className="text-accent">.</span>
              </h1>
              <p className="m-0 max-w-[52ch] text-pretty text-[clamp(17px,1.4vw,19px)] text-ink-2">{s.intro}</p>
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
            <div className="max-[860px]:hidden">
              <FigureFrame name={s.figure} label={FIGURE_LABEL[s.figure]} caption={`${s.name}, the way we do it.`} />
            </div>
          </div>
        </section>

        <section data-plate="surface" className="border-b border-line bg-surface">
          <div className="shell grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] items-start gap-[clamp(32px,5vw,80px)] py-[clamp(64px,8vw,112px)] max-[860px]:grid-cols-1">
            <div className="flex flex-col gap-6">
              <h2 className={h2}>{s.job.h2}</h2>
              <p className="m-0 max-w-[44ch] text-pretty text-[clamp(17px,1.4vw,19px)] text-ink-2">
                Every Hours Check maps one job step by step. Here&apos;s what the fix takes out, and what it puts in.
              </p>
              <ul className="m-0 flex list-none flex-col p-0">
                {s.points.map((p) => (
                  <li key={p} className="grid grid-cols-[24px_minmax(0,1fr)] gap-2 border-t border-line py-3.5 last:border-b">
                    <span aria-hidden="true" className="text-accent">→</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <JobDiff job={s.job} />
          </div>
        </section>

        {s.examples && (
          <section data-plate="bg" className="border-b border-line">
            <div className="shell flex flex-col gap-[clamp(28px,4vw,48px)] py-[clamp(64px,8vw,112px)]">
              <h2 className={h2}>{s.examples.h2}</h2>
              <div className="grid grid-cols-2 gap-x-[clamp(32px,5vw,80px)] border-b border-line max-[860px]:grid-cols-1">
                {s.examples.items.map(([name, what]) => (
                  <div key={name} className="border-t border-line py-[22px]">
                    <h3 className="m-0 mb-1.5 font-display text-[clamp(19px,1.8vw,23px)] font-medium leading-[1.25] tracking-[-.01em]">
                      {name}
                    </h3>
                    <p className="m-0 max-w-[52ch] text-ink-2">{what}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {caseStudy && proof && (
          <section data-plate="bg" className="border-b border-line">
            <div className="shell flex max-w-[980px] flex-col gap-7 py-[clamp(64px,8vw,112px)]">
              <blockquote className="m-0 text-balance font-display text-[clamp(24px,2.8vw,38px)] font-medium leading-[1.22] tracking-[-.02em] text-ink">
                {caseStudy.quote ? `“${proof}”` : proof}
              </blockquote>
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-4">
                <span className="text-ink-2">{caseStudy.quote?.by ?? caseStudy.client}</span>
                <a
                  href={caseStudy.path}
                  className="border-b border-accent pb-[3px] font-mono text-xs uppercase tracking-[.06em] text-ink hover:text-accent"
                >
                  {caseStudy.teaser} →
                </a>
              </div>
            </div>
          </section>
        )}

        <section id="faq" data-plate="surface" className="scroll-mt-24 border-b border-line bg-surface">
          <div className="shell grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] gap-[clamp(32px,5vw,80px)] py-[clamp(64px,8vw,112px)] max-[860px]:grid-cols-1">
            <h2 className={h2}>Questions people ask first.</h2>
            <div>
              <div className="flex flex-col border-b border-line">
                {s.faq.map(([q, a]) => (
                  <div key={q} className="border-t border-line py-[22px]">
                    <h3 className="m-0 mb-1.5 font-display text-[clamp(19px,1.8vw,23px)] font-medium leading-[1.25] tracking-[-.01em]">
                      {q}
                    </h3>
                    <p className="m-0 text-ink-2">{a}</p>
                    {questionFor(q) && (
                  <a href={questionFor(q)!.path} className="mt-2 inline-block font-mono text-xs uppercase tracking-[.06em] text-ink hover:text-accent">
                    The full answer →
                  </a>
                )}
                  </div>
                ))}
              </div>
              <p className="m-0 mt-8 text-ink-2">
                Also see{' '}
                {SERVICES.filter((x) => x.slug !== s.slug).map((x, i, others) => (
                  <span key={x.slug}>
                    {i > 0 && (i === others.length - 1 ? ' and ' : ', ')}
                    <a href={`/${x.slug}`} className="border-b border-line-strong text-ink hover:border-ink">
                      {x.name.toLowerCase()}
                    </a>
                  </span>
                ))}
                .
              </p>
            </div>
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
