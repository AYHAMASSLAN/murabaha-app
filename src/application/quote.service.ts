import type { MurabahaQuote } from '../shared/types/quote';

/**
 * Validates the required schema fields for a Murabaha quote.
 */
export function validate(input: MurabahaQuote): MurabahaQuote {
  const hasRequiredFields =
    typeof input === 'object' &&
    input !== null &&
    typeof input.credit === 'object' &&
    input.credit !== null &&
    typeof input.pricing === 'object' &&
    input.pricing !== null &&
    typeof input.credit.creditLimit === 'number' &&
    typeof input.credit.downPaymentPercent === 'number' &&
    typeof input.credit.guaranteeLevel === 'number' &&
    typeof input.credit.riskScore === 'number' &&
    typeof input.pricing.profitPercent === 'number' &&
    typeof input.pricing.profitUsd === 'number' &&
    typeof input.pricing.totalPriceUsd === 'number' &&
    typeof input.pricing.remainingUsd === 'number' &&
    typeof input.pricing.monthlyInstallmentUsd === 'number' &&
    typeof input.pricing.downPaymentUsd === 'number';

  if (!hasRequiredFields) {
    throw new Error('Invalid Murabaha quote structure');
  }

  return Object.freeze(input) as MurabahaQuote;
}
