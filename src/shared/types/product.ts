/**
 * Represents a product in the Murabaha domain.
 */
export interface Product {
  /** Unique product identifier. */
  readonly id: string;
  /** Product display name. */
  readonly name: string;
  /** Product category. */
  readonly category: string;
  /** Base price in USD. */
  readonly basePriceUsd: number;
  /** Profit margin for the product. */
  readonly profitMargin: number;
  /** Current product status. */
  readonly status: string;
  /** Creation timestamp. */
  readonly createdAt: string;
  /** Last update timestamp. */
  readonly updatedAt: string;
}
