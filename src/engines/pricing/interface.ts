/**
 * Contract for pricing domain operations.
 */
export interface IPricingDomain {
  /**
   * Calculates the full price for a pricing scenario.
   */
  calculatePrice(input: import('./types').PricingInput): import('./types').PricingResult;
  /**
   * Calculates the profit amount for a pricing scenario.
   */
  calculateProfit(input: import('./types').PricingInput): number;
  /**
   * Calculates the installment amount for a pricing scenario.
   */
  calculateInstallment(input: import('./types').PricingInput): number;
  /**
   * Calculates the down payment amount for a pricing scenario.
   */
  calculateDownPayment(input: import('./types').PricingInput): number;
  /**
   * Calculates the total payable amount for a pricing scenario.
   */
  calculateTotal(input: import('./types').PricingInput): number;
}
