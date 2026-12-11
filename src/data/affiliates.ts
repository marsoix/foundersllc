/**
 * Single source of truth for every affiliate partner on FoundersLLC.
 *
 * Pricing model notes:
 * - `formationFee` is the provider's base LLC package price (state fee excluded).
 * - All LLC providers below include the first year of registered agent service.
 * - EIN and operating-agreement figures are published add-on estimates used by
 *   the calculator; they are intentionally conservative and clearly labelled.
 * - Update `registeredAgentRenewal` once a year after checking partner pricing.
 */
export type AffiliateCategory = 'llc' | 'launch';

export interface AffiliatePricing {
  /** Base formation package price in USD (state fee excluded). */
  formationFee: number;
  /** Whether the first year of registered agent service is bundled. */
  registeredAgentIncludedYear1: boolean;
  /** Registered agent renewal price from year two. */
  registeredAgentRenewal: number;
  /** Optional EIN filing add-on. */
  einFee: number;
  /** Optional operating agreement add-on. */
  operatingAgreementFee: number;
}

export interface Affiliate {
  id: string;
  name: string;
  shortName: string;
  badge: string;
  rating: number;
  startingPrice: string;
  bestFor: string;
  pros: string[];
  cons: string[];
  affiliateUrl: string;
  category: AffiliateCategory;
  summary: string;
  highlights: string[];
  pricing: AffiliatePricing;
}

export const affiliates: Affiliate[] = [
  {
    id: 'registered-agents-inc',
    name: 'Registered Agents Inc.',
    shortName: 'Registered Agents',
    badge: "Editor's Choice — Best Overall",
    rating: 4.9,
    startingPrice: '$200 + State Fee',
    bestFor: 'Privacy, nationwide compliance & serious founders',
    pros: [
      'Free business address & mail scanning privacy',
      'Instant local filings across all 50 states',
      'Transparent renewal pricing with no hidden upsells',
    ],
    cons: ['Higher upfront package than bare-bones filers'],
    affiliateUrl: 'https://foundersllc.online/go/registered-agents-inc',
    category: 'llc',
    summary:
      'A privacy-first formation and registered agent specialist with in-house teams in every state, a real business address, and refreshingly few checkout upsells.',
    highlights: ['1 year registered agent included', 'Business address + mail scanning', 'All 50 states'],
    pricing: {
      formationFee: 200,
      registeredAgentIncludedYear1: true,
      registeredAgentRenewal: 95,
      einFee: 50,
      operatingAgreementFee: 0,
    },
  },
  {
    id: 'northwest',
    name: 'Northwest Registered Agent',
    shortName: 'Northwest',
    badge: 'Best Privacy & Support',
    rating: 4.8,
    startingPrice: '$39 + State Fee',
    bestFor: 'Hands-on Corporate Guide support & privacy protection',
    pros: [
      'Uses their address on public state records',
      'Real US-based Corporate Guides',
      'No aggressive third-party upsell barrage',
    ],
    cons: ['EIN and Operating Agreement cost extra on base tier'],
    affiliateUrl: 'https://foundersllc.online/go/northwest',
    category: 'llc',
    summary:
      'The gold standard for human support. Northwest pairs low-cost formations with US-based Corporate Guides, strong privacy defaults, and a calm, no-pressure checkout.',
    highlights: ['1 year registered agent included', 'US-based Corporate Guides', 'Privacy on public records'],
    pricing: {
      formationFee: 39,
      registeredAgentIncludedYear1: true,
      registeredAgentRenewal: 125,
      einFee: 50,
      operatingAgreementFee: 50,
    },
  },
  {
    id: 'bizee',
    name: 'Bizee (formerly Incfile)',
    shortName: 'Bizee',
    badge: 'Best $0 Filing Option',
    rating: 4.6,
    startingPrice: '$0 + State Fee',
    bestFor: 'Budget-conscious solo founders',
    pros: [
      '$0 formation fee (pay only state filing fee)',
      'Includes 1st year of Registered Agent free',
      'Fast online dashboard',
    ],
    cons: [
      'High Registered Agent renewal fee ($119/yr) after year 1',
      'Heavy upsell flow during checkout',
    ],
    affiliateUrl: 'https://foundersllc.online/go/bizee',
    category: 'llc',
    summary:
      'The cheapest way to get a compliant LLC on day one. Bizee charges $0 for formation and bundles a year of registered agent service, then recovers margin on renewals and add-ons.',
    highlights: ['$0 formation fee', '1 year registered agent included', 'Fast online dashboard'],
    pricing: {
      formationFee: 0,
      registeredAgentIncludedYear1: true,
      registeredAgentRenewal: 119,
      einFee: 70,
      operatingAgreementFee: 70,
    },
  },
  {
    id: 'weblium',
    name: 'Weblium',
    shortName: 'Weblium',
    badge: 'Fastest LLC Business Website',
    rating: 4.7,
    startingPrice: 'Free Plan / $8.25/mo Pro',
    bestFor: 'Launching a professional LLC website in under 1 hour',
    pros: [
      'AI-assisted business templates',
      'Built-in SSL, hosting & fast load speeds',
      'Zero coding required',
    ],
    cons: ['Not built for large multi-thousand SKU stores'],
    affiliateUrl: 'https://foundersllc.online/go/weblium',
    category: 'launch',
    summary:
      'A fast, design-forward website builder for service businesses that need a credible online presence the same afternoon they file their LLC.',
    highlights: ['AI-assisted templates', 'SSL & hosting included', 'No code'],
    pricing: {
      formationFee: 0,
      registeredAgentIncludedYear1: false,
      registeredAgentRenewal: 0,
      einFee: 0,
      operatingAgreementFee: 0,
    },
  },
  {
    id: 'shopify',
    name: 'Shopify',
    shortName: 'Shopify',
    badge: 'Best for E-Commerce LLCs',
    rating: 4.9,
    startingPrice: '$1/mo Trial',
    bestFor: 'Selling physical or digital products online',
    pros: [
      'Industry-leading checkout conversion',
      'Seamless LLC & EIN integration for Shopify Payments',
      'Scales from 1 product to global brand',
    ],
    cons: ['Monthly subscription + app ecosystem costs'],
    affiliateUrl: 'https://foundersllc.online/go/shopify',
    category: 'launch',
    summary:
      'The default operating system for product businesses. Shopify combines a high-converting checkout with the payments, tax, and fulfillment integrations an LLC needs.',
    highlights: ['Best-in-class checkout', 'Shopify Payments ready', 'Scales globally'],
    pricing: {
      formationFee: 0,
      registeredAgentIncludedYear1: false,
      registeredAgentRenewal: 0,
      einFee: 0,
      operatingAgreementFee: 0,
    },
  },
];

export const llcProviders: Affiliate[] = affiliates.filter((a) => a.category === 'llc');
export const launchProviders: Affiliate[] = affiliates.filter((a) => a.category === 'launch');

/** The three services compared on the homepage and every state guide. */
export const topLlcProviders: Affiliate[] = [...llcProviders].sort((a, b) => b.rating - a.rating);

export function getAffiliate(id: string): Affiliate {
  const provider = affiliates.find((a) => a.id === id);
  if (!provider) throw new Error(`Unknown affiliate: ${id}`);
  return provider;
}

export const editorChoice = getAffiliate('registered-agents-inc');
export const bestSupport = getAffiliate('northwest');
export const bestValue = getAffiliate('bizee');
export const websitePick = getAffiliate('weblium');
export const storePick = getAffiliate('shopify');
