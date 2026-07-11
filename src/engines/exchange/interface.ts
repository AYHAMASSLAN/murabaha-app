/**
 * Contract for the exchange domain.
 */
export interface IExchangeDomain {
  /** Resolves the appropriate exchange rate for a request. */
  resolveExchangeRate(input: import('./types').ExchangeRateInput): import('./types').ExchangeRateResult;
}
