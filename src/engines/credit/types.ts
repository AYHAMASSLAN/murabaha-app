/**
 * Supported credit tiers for the credit domain.
 */
export type CreditTier = 'bronze' | 'silver' | 'gold' | 'platinum';

/**
 * Input for credit evaluation.
 */
export interface CreditEvaluationInput {
  /** Credit tier selected for the customer. */
  readonly tier: CreditTier;
}

/**
 * Result of credit evaluation.
 */
export interface CreditEvaluationResult {
  /** Maximum credit limit granted. */
  readonly creditLimit: number;
  /** Down payment percentage required. */
  readonly downPaymentPercent: number;
  /** Guarantee level assigned to the customer. */
  readonly guaranteeLevel: number;
  /** Risk score for the customer. */
  readonly riskScore: number;
}
