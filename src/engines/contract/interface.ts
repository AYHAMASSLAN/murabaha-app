/**
 * Contract for the contract domain.
 */
export interface IContractDomain {
  /** Creates a contract draft from a completed quote. */
  createMurabahaContract(input: import('./engine').CreateMurabahaContractInput): import('./engine').MurabahaContractResult;
}
