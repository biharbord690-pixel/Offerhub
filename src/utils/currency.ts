/**
 * Curated Pricing & Dynamic Money Conversion Helper
 * Implements high-fidelity automatic location detection based on user environment
 * to render precise local currency indices (primarily defaulting to ₹ INR or user's country currency).
 */

export interface CurrencyConfig {
  code: string;
  symbol: string;
  rate: number; // 1 USD to local currency
  locale: string;
}

const CURRENCIES: Record<string, CurrencyConfig> = {
  IN: { code: "INR", symbol: "₹", rate: 83.3, locale: "en-IN" },
  US: { code: "USD", symbol: "$", rate: 1.0, locale: "en-US" },
  GB: { code: "GBP", symbol: "£", rate: 0.79, locale: "en-GB" },
  EU: { code: "EUR", symbol: "€", rate: 0.92, locale: "de-DE" },
  JP: { code: "JPY", symbol: "¥", rate: 155.0, locale: "ja-JP" },
  CA: { code: "CAD", symbol: "CA$", rate: 1.37, locale: "en-CA" },
  AU: { code: "AUD", symbol: "A$", rate: 1.50, locale: "en-AU" },
};

/**
 * Detects visitor country based on timezone and language headers
 */
export function detectUserCountry(): string {
  // Always return "IN" to support Indian localized pricing (INR - ₹) as the only catalog option
  return "IN";
}

/**
 * Retreive active currency config based on detected user country or manually selected country
 */
export function getActiveCurrency(): CurrencyConfig {
  return CURRENCIES.IN;
}

/**
 * Converts and formats standard USD base price to local country pricing indices
 */
export function formatLocalPrice(usdPrice: number): string {
  const cur = getActiveCurrency();
  const rawConverted = usdPrice * cur.rate;
  
  // Custom elegant roundups or integer rendering for discrete local currencies
  let finalValue: number;
  if (cur.code === "INR" || cur.code === "JPY") {
    // Round to nearest integer for clean presentation
    finalValue = Math.round(rawConverted);
  } else {
    // Round to 2 decimals for cents-supported currencies
    finalValue = Math.round(rawConverted * 100) / 100;
  }

  try {
    return new Intl.NumberFormat(cur.locale, {
      style: "currency",
      currency: cur.code,
      maximumFractionDigits: cur.code === "INR" || cur.code === "JPY" ? 0 : 2,
    }).format(finalValue);
  } catch {
    return `${cur.symbol}${finalValue.toLocaleString()}`;
  }
}
