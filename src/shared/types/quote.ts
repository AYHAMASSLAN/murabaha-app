/**
 * Unified financial quote model used by the pricing integration layer.
 */
export type MurabahaQuote = {
  /** Credit evaluation details. */
  credit: {
    /** Maximum credit limit granted. */
    creditLimit: number;
    /** Required down payment percentage. */
    downPaymentPercent: number;
    /** Guarantee level assigned to the customer. */
    guaranteeLevel: number;
    /** Risk score assigned to the customer. */
    riskScore: number;
  };
  /** Pricing calculation details. */
  pricing: {
    /** Profit percentage applied. */
    profitPercent: number;
    /** Profit amount in USD. */
    profitUsd: number;
    /** Total price in USD. */
    totalPriceUsd: number;
    /** Remaining amount after down payment. */
    remainingUsd: number;
    /** Monthly installment amount in USD. */
    monthlyInstallmentUsd: number;
    /** Down payment amount in USD. */
    downPaymentUsd: number;
  };
};
