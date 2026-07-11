import { DEFAULT_EXCHANGE_RATES } from './constants';
import type { ExchangeRateType, ExchangeRateInput, ExchangeRateResult } from './types';

/**
 * Returns the appropriate exchange rate for the requested operation.
 */
export function resolveExchangeRate(input: ExchangeRateInput): ExchangeRateResult {
  const rateByType: Record<ExchangeRateType, number> = {
    platform: DEFAULT_EXCHANGE_RATES.platform,
    contract: input.contractRate,
    payment: input.paymentRate,
  };

  return {
    rateType: input.rateType,
    rate: rateByType[input.rateType],
  };
}
