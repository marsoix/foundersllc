import { absoluteUrl, site } from './site';

export type JsonLd = Record<string, unknown>;

export const organizationId = `${site.url}/#organization`;
export const websiteId = `${site.url}/#website`;

export function organizationSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': organizationId,
    name: site.name,
    url: site.url,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/favicon.svg'),
    },
    description: site.description,
    email: site.email,
    foundingDate: '2026',
    knowsAbout: [
      'LLC formation',
      'Registered agent services',
      'US state filing fees',
      'Small business compliance',
    ],
  };
}

export function websiteSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    name: site.name,
    url: site.url,
    description: site.description,
    publisher: { '@id': organizationId },
    inLanguage: 'en-US',
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function faqSchema(items: FaqItem[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export interface ArticleSchemaOptions {
  headline: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
  image?: string;
}

export function articleSchema({
  headline,
  description,
  path,
  datePublished = '2026-11-01',
  dateModified = site.updatedISO,
  image = '/og.png',
}: ArticleSchemaOptions): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    datePublished,
    dateModified,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absoluteUrl(path),
    },
    image: absoluteUrl(image),
    author: {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
    },
    publisher: { '@id': organizationId },
    inLanguage: 'en-US',
  };
}

export function webPageSchema(options: {
  name: string;
  description: string;
  path: string;
  type?: 'WebPage' | 'CollectionPage';
}): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': options.type ?? 'WebPage',
    name: options.name,
    description: options.description,
    url: absoluteUrl(options.path),
    isPartOf: { '@id': websiteId },
    publisher: { '@id': organizationId },
    inLanguage: 'en-US',
  };
}
