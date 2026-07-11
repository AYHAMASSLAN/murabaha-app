/**
 * Represents a contract in the Murabaha domain.
 */
export interface Contract {
  /** Unique contract identifier. */
  readonly id: string;
  /** Identifier of the associated request. */
  readonly requestId: string;
  /** Identifier of the customer. */
  readonly customerId: string;
  /** Identifier of the product. */
  readonly productId: string;
  /** Total contract value in USD. */
  readonly totalUsd: number;
  /** Profit amount in USD. */
  readonly profitUsd: number;
  /** Remaining amount in USD. */
  readonly remainingUsd: number;
}
