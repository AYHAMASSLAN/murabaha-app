/**
 * Contract for the credit domain.
 */
export interface ICreditDomain {
  /** Evaluates a customer credit tier. */
  evaluateCredit(input: import('./types').CreditEvaluationInput): import('./types').CreditEvaluationResult;
}
