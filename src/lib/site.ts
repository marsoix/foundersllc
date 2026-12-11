/**
 * Central site configuration.
 * Update the domain, contact email and editorial dates here once.
 */
export const site = {
  name: 'FoundersLLC',
  legalName: 'FoundersLLC',
  url: 'https://foundersllc.online',
  title: 'FoundersLLC — US LLC Formation Compared',
  description:
    'Independent, data-driven comparisons of the best LLC formation services, state filing fees, and post-formation tools for US founders.',
  email: 'supp@foundersllc.online',
  locale: 'en_US',
  language: 'en',
  publishedYear: 2026,
  updatedLabel: 'December 2026',
  updatedISO: '2026-12-11',
  disclosure:
    'Independent comparison resource. We may earn a commission when you use our links at no extra cost to you.',
} as const;

/** Convert a root-relative path into an absolute URL. */
export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString();
}
