import { WORDMARK } from './wordmarkPath';

/** "stash labs" drawn as a shape, so the logo needs no font. Sized in em by the parent's font-size; its bottom is the baseline. */
export function WordmarkText({ className = '' }: { className?: string }) {
  const { width, height, upm, d } = WORDMARK;
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      style={{ width: `${width / upm}em`, height: `${height / upm}em` }}
      className={`overflow-visible ${className}`}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

/** The folded mark. Hover flips the middle slab and kicks the full stop. */
export function Mark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <polygon
        data-fold=""
        points="24,32 76,52 76,70 24,50"
        style={{ fill: 'var(--accent)' }}
      />
      <polygon points="88,8 24,32 24,50 88,26" fill="currentColor" />
      <polygon points="76,52 12,76 12,94 76,70" fill="currentColor" />
    </svg>
  );
}

export function Wordmark({
  href,
  label = 'Stash Labs home',
}: {
  href: string;
  label?: string;
}) {
  return (
    <a
      href={href}
      data-logo=""
      aria-label={label}
      className="flex items-center gap-2.5 text-ink"
    >
      <Mark />
      <span className="inline-flex items-baseline text-[21px] leading-none">
        <WordmarkText />
        <svg
          width="5"
          height="6"
          viewBox="0 0 13 14"
          className="ml-0.5 overflow-visible"
          aria-hidden="true"
        >
          <polygon
            data-stop=""
            points="0,0 13,5 13,14 0,9"
            style={{ fill: 'var(--accent)' }}
          />
        </svg>
      </span>
    </a>
  );
}
