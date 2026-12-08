import type { MetadataRoute } from 'next';

const disallow = ['/admin', '/api/'];

/** Named AI crawlers get the same rules as everyone; listing them says plainly that answer engines are welcome. */
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow },
      { userAgent: AI_CRAWLERS, allow: '/', disallow },
    ],
    sitemap: 'https://www.stashlabs.com.au/sitemap.xml',
  };
}
