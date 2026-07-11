import { evaluateCredit } from '../engines/credit/engine';
import { createMurabahaContract } from '../engines/contract/engine';
import { calculatePricing } from '../engines/pricing/engine';
import type { MurabahaQuote } from '../shared/types/quote';
import { enforceMurabahaPipeline } from './architecture.gate';
import { validate as validateMurabahaQuote } from './quote.service';

/**
 * Input for generating a complete Murabaha financial workflow.
 */
export interface MurabahaOrchestratorInput {
  /** Base product price in USD. */
  readonly productPriceUsd: number;
  /** Product category. */
  readonly category: 'phones' | 'laptops' | 'home' | 'accessories';
  /** Installment duration in months. */
  readonly durationMonths: 6 | 12 | 18;
  /** Customer credit tier. */
  readonly creditTier: 'bronze' | 'silver' | 'gold' | 'platinum';
  /** Customer identifier. */
  readonly customerId: string;
  /** Product identifier. */
  readonly productId: string;
  /** Exchange rate used for the contract. */
  readonly exchangeRate: number;
  /** Start date for the contract. */
  readonly startDate: string;
}

/**
 * Unified output for the Murabaha financial workflow.
 */
export interface MurabahaOrchestratorResult {
  /** Generated unified quote. */
  readonly quote: MurabahaQuote;
  /** Generated contract. */
  readonly contract: ReturnType<typeof createMurabahaContract>;
}

/**
 * Orchestrates the full financial workflow from credit evaluation to contract creation.
 */
export function generateMurabahaContract(input: MurabahaOrchestratorInput): MurabahaOrchestratorResult {
  enforceMurabahaPipeline();

  const credit = evaluateCredit({ tier: input.creditTier });

  const pricing = calculatePricing({
    productPriceUsd: input.productPriceUsd,
    category: input.category,
    durationMonths: input.durationMonths,
    downPaymentPercent: credit.downPaymentPercent,
  });

  const quote = validateMurabahaQuote({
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
  });

  const contract = createMurabahaContract({
    customerId: input.customerId,
    productId: input.productId,
    quote,
    exchangeRate: input.exchangeRate,
    startDate: input.startDate,
  });

  return {
    quote,
    contract,
  };
}
