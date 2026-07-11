/**
 * Represents a payment record in the Murabaha domain.
 */
export interface Payment {
  /** Unique payment identifier. */
  readonly id: string;
  /** Identifier of the related contract. */
  readonly contractId: string;
  /** Payment amount in USD. */
  readonly amountUsd: number;
  /** Exchange rate used for conversion. */
  readonly exchangeRate: number;
  /** Payment amount in SYP. */
  readonly amountSyp: number;
  /** Payment timestamp. */
  readonly paidAt: string;
}
