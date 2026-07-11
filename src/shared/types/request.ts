/**
 * Represents a customer request in the Murabaha domain.
 */
export interface Request {
  /** Unique request identifier. */
  readonly id: string;
  /** Identifier of the requesting customer. */
  readonly customerId: string;
  /** Identifier of the requested product. */
  readonly productId: string;
  /** Requested installment duration. */
  readonly duration: number;
  /** Down payment amount. */
  readonly downPayment: number;
  /** Current request status. */
  readonly status: string;
}
