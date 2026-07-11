import { evaluateCredit } from '../credit/engine';
import { calculatePricing } from './engine';
import type { MurabahaQuote } from '../../shared/types/quote';

/**
 * Input for creating a complete Murabaha quote.
 */
export interface MurabahaQuoteInput {
  /** Base product price in USD. */
  readonly productPriceUsd: number;
  /** Product category. */
  readonly category: 'phones' | 'laptops' | 'home' | 'accessories';
  /** Installment duration in months. */
  readonly durationMonths: 6 | 12 | 18;
  /** Customer credit tier. */
  readonly creditTier: 'bronze' | 'silver' | 'gold' | 'platinum';
}

/**
 * Orchestrates credit evaluation and pricing calculation into a single quote response.
 */
export function calculateMurabahaQuote(input: MurabahaQuoteInput): MurabahaQuote {
  if (![6, 12, 18].includes(input.durationMonths)) {
    throw new Error('Invalid durationMonths');
  }

  const validTiers = ['bronze', 'silver', 'gold', 'platinum'] as const;
  if (!validTiers.includes(input.creditTier)) {
    throw new Error('Invalid creditTier');
  }

  const credit = evaluateCredit({ tier: input.creditTier });
  const pricing = calculatePricing({
    productPriceUsd: input.productPriceUsd,
    category: input.category,
    durationMonths: input.durationMonths,
    downPaymentPercent: credit.downPaymentPercent,
  });

  return {
    credit: {
      creditLimit: credit.creditLimit,
      downPaymentPercent: credit.downPaymentPercent,
      guaranteeLevel: credit.guaranteeLevel,
      riskScore: credit.riskScore,
    },
    pricing: {
      profitPercent: pricing.profitPercent,
      profitUsd: pricing.profitUsd,
      totalPriceUsd: pricing.totalPriceUsd,
      remainingUsd: pricing.remainingUsd,
      monthlyInstallmentUsd: pricing.monthlyInstallmentUsd,
      downPaymentUsd: pricing.totalPriceUsd * credit.downPaymentPercent,
    },
  };
}
