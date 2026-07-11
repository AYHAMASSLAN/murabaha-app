/**
 * Supported exchange-rate operation types.
 */
export type ExchangeRateType = 'platform' | 'contract' | 'payment';

/**
 * Input for resolving a domain exchange rate.
 */
export interface ExchangeRateInput {
  /** Type of exchange-rate lookup being requested. */
  readonly rateType: ExchangeRateType;
  /** Contract exchange rate to use when the contract flow requires it. */
  readonly contractRate: number;
  /** Payment exchange rate to use when the payment flow requires it. */
  readonly paymentRate: number;
}

/**
 * Resolved exchange-rate information.
 */
export interface ExchangeRateResult {
  /** Type of exchange-rate lookup that was resolved. */
  readonly rateType: ExchangeRateType;
  /** Resolved exchange rate. */
  readonly rate: number;
}
