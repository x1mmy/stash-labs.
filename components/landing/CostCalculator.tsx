'use client';

import { useState } from 'react';
import { annualAdminCost } from '@/lib/costCalc';

const nf = new Intl.NumberFormat('en-AU');
const label = 'flex flex-col gap-2.5 text-[15px] text-ink-2';
const slider = 'w-full cursor-pointer accent-accent';

export function CostCalculator() {
  const [hours, setHours] = useState(6);
  const [rate, setRate] = useState(38);
  const [weeks, setWeeks] = useState('48');
  const result = annualAdminCost(hours, rate, parseFloat(weeks));

  return (
    <section id="cost" data-plate="bg" className="border-b border-line">
      <div className="shell py-[clamp(56px,7vw,96px)]">
        <div className="mb-[clamp(24px,3vw,40px)] flex flex-col gap-3">
          <h2 className="m-0 font-display text-[clamp(28px,3.4vw,44px)] font-medium leading-[1.1] tracking-[-.025em]">
            What is admin costing you?
          </h2>
          <p className="m-0 max-w-[52ch] text-pretty text-[clamp(17px,1.5vw,20px)] text-ink-2">
            A rough estimate. The free Hours Check gives you the real number in writing.
          </p>
        </div>
        <div className="grid max-w-[880px] grid-cols-2 gap-[clamp(28px,4vw,56px)] rounded-[2px] border border-line bg-surface p-[clamp(24px,3.4vw,40px)] max-[760px]:grid-cols-1">
          <div className="flex flex-col gap-7">
            <label className={label}>
              <span>
                Hours a week lost to retyping, chasing and spreadsheets:{' '}
                <strong className="text-ink">{hours}</strong>
              </span>
              <input
                type="range"
                min={1}
                max={40}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className={slider}
              />
            </label>
            <label className={label}>
              <span>
                Hourly cost of the person doing it (A$):{' '}
                <strong className="text-ink">A${rate}</strong>
              </span>
              <input
                type="range"
                min={25}
                max={120}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className={slider}
              />
            </label>
            <label className={label}>
              <span>Working weeks a year</span>
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={52}
                value={weeks}
                onChange={(e) => setWeeks(e.target.value)}
                className="w-28 rounded-[2px] border border-line-strong bg-bg px-3 py-2.5 text-base text-ink"
              />
            </label>
          </div>
          <div className="flex flex-col gap-2" aria-live="polite">
            <span className="text-ink-2">About</span>
            <span className="font-display text-[clamp(40px,5vw,60px)] font-medium leading-none tracking-[-.03em] text-accent">
              A${nf.format(result.dollars)}
            </span>
            <span className="text-ink-2">each year</span>
            <span className="text-ink-2">That&apos;s {nf.format(result.hours)} hours a year</span>
            <a
              href="#book"
              className="cta mt-4 inline-flex w-fit items-center gap-3 rounded-[2px] bg-accent px-6 py-4 text-base font-semibold text-accent-ink"
            >
              Book a free Hours Check <span aria-hidden="true">→</span>
            </a>
            <p className="m-0 mt-2 text-[13px] text-ink-2">Illustrative estimate only, not a quote.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
