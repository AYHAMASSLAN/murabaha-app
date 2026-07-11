/**
 * Contract for the guarantee domain.
 */
export interface IGuaranteeDomain {
  /** Calculates the guarantee requirements for a financing scenario. */
  calculateGuarantee(input: import('./engine').GuaranteeInput): import('./engine').GuaranteeResult;
}
