import type { Product } from '../../../shared/types';

/**
 * Repository contract for product persistence operations.
 */
export interface IProductRepository {
  /** Finds a product by its identifier. */
  findById(id: string): Promise<Product | null>;
  /** Lists all available products. */
  list(): Promise<Product[]>;
  /** Creates a new product record. */
  create(input: Product): Promise<Product>;
  /** Updates an existing product record. */
  update(id: string, input: Partial<Product>): Promise<Product>;
  /** Deletes a product record. */
  delete(id: string): Promise<void>;
}
