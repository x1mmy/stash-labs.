import type { MetadataRoute } from 'next';
import { SERVICES } from '../lib/services.ts';
import { CASE_STUDIES } from '../lib/caseStudy.ts';
import { QUESTIONS } from '../lib/questions.ts';

const baseUrl = 'https://www.stashlabs.com.au';
/** Bump when page content changes. A build-time date tells Google every page changed on every deploy. */
const CONTENT_UPDATED = '2026-12-16';

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number) => ({
    url: `${baseUrl}${path}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: 'monthly' as const,
    priority,
  });
  return [
    page('', 1),
    page('/hours-check', 0.9),
    ...SERVICES.map((s) => page(`/${s.slug}`, 0.8)),
    page('/signs', 0.7),
    ...CASE_STUDIES.map((c) => page(c.path, 0.7)),
    page('/questions', 0.7),
    ...QUESTIONS.map((x) => page(x.path, 0.6)),
    page('/card', 0.4),
  ];
}
