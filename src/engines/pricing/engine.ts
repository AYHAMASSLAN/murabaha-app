import { PROFIT_MARGIN_MATRIX } from './constants';
import type { PricingInput, PricingResult } from './types';

/**
 * Resolves the profit percentage for the given product category and duration.
 */
function resolveProfitPercent(input: PricingInput): number {
  const categoryKey = input.category === 'home' ? 'home_appliances' : input.category;
  const marginMatrix = PROFIT_MARGIN_MATRIX[categoryKey as keyof typeof PROFIT_MARGIN_MATRIX];

  return marginMatrix[input.durationMonths];
}

/**
 * Calculates a pricing quote using the pricing input and the external down payment percentage.
 */
export function calculatePricing(input: PricingInput): PricingResult {
  const profitPercent = resolveProfitPercent(input);
  const profitUsd = input.productPriceUsd * profitPercent;
  const totalPriceUsd = input.productPriceUsd + profitUsd;
  const downPaymentUsd = totalPriceUsd * input.downPaymentPercent;
  const remainingUsd = totalPriceUsd - downPaymentUsd;
  const monthlyInstallmentUsd = remainingUsd / input.durationMonths;

  return {
    profitPercent,
    profitUsd,
    totalPriceUsd,
    remainingUsd,
    monthlyInstallmentUsd,
  };
}
