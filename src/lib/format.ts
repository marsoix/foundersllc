import type { Affiliate } from '../data/affiliates';
import type { StateRecord } from '../data/states';
import { site } from './site';

/** Format a USD amount without cents when the value is a whole dollar. */
export function formatCurrency(value: number): string {
  const hasCents = Math.round(value * 100) % 100 !== 0;
  return `$${value.toLocaleString('en-US', {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}

/** Convert an affiliate tracking URL to an on-site /go/ path. */
export function affiliatePath(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'foundersllc.online' || parsed.hostname === 'www.foundersllc.online') {
      return parsed.pathname;
    }
    return url;
  } catch {
    return url;
  }
}

/** Base formation package plus the state filing fee. */
export function providerStateTotal(provider: Affiliate, state: StateRecord): number {
  return provider.pricing.formationFee + state.filingFee;
}

/** First-year total including optional EIN and operating agreement add-ons. */
export function providerFirstYearTotal(
  provider: Affiliate,
  state: StateRecord,
  withEinAndOperatingAgreement = false,
): number {
  const addOns = withEinAndOperatingAgreement
    ? provider.pricing.einFee + provider.pricing.operatingAgreementFee
    : 0;
  return provider.pricing.formationFee + state.filingFee + addOns;
}

/** Recurring annual cost: state report/franchise fee + registered agent renewal. */
export function providerAnnualTotal(
  provider: Affiliate,
  state: StateRecord,
  withRegisteredAgent = true,
): number {
  const agent = withRegisteredAgent ? provider.pricing.registeredAgentRenewal : 0;
  return state.annualReportFee + agent;
}

export function annualFeeLabel(state: StateRecord): string {
  if (state.annualReportFee === 0) {
    if (state.annualFrequency === 'None') return 'No annual state fee';
    return `$0 ${state.annualFrequency.toLowerCase()} report`;
  }
  return `${formatCurrency(state.annualReportFee)} ${state.annualFrequency.toLowerCase()}`;
}

export function updatedDate(): string {
  return new Date(site.updatedISO).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
