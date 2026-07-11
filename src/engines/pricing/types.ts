/**
 * Supported product categories for pricing scenarios.
 */
export type ProductCategory = keyof typeof import('./constants').PRODUCT_CATEGORIES;

/**
 * Supported installment duration values in months.
 */
export type InstallmentDuration = (typeof import('./constants').INSTALLMENT_DURATIONS)[number];

/**
 * Input data required to calculate pricing details.
 */
export interface PricingInput {
  /** Base price in USD. */
  readonly productPriceUsd: number;
  /** Product category. */
  readonly category: 'phones' | 'laptops' | 'home' | 'accessories';
  /** Installment duration in months. */
  readonly durationMonths: InstallmentDuration;
  /** Down payment percentage provided by the credit layer. */
  readonly downPaymentPercent: number;
}

/**
 * Result structure for pricing calculations.
 */
export interface PricingResult {
  /** Profit percentage applied to the base price. */
  readonly profitPercent: number;
  /** Profit amount. */
  readonly profitUsd: number;
  /** Total price including profit. */
  readonly totalPriceUsd: number;
  /** Remaining amount after down payment. */
  readonly remainingUsd: number;
  /** Monthly installment amount. */
  readonly monthlyInstallmentUsd: number;
}
