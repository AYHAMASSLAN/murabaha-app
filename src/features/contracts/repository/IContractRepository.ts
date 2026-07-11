import type { Contract } from '../../../shared/types';

/**
 * Repository contract for contract persistence operations.
 */
export interface IContractRepository {
  /** Finds a contract by its identifier. */
  findById(id: string): Promise<Contract | null>;
  /** Lists contracts for a customer. */
  listByCustomerId(customerId: string): Promise<Contract[]>;
  /** Creates a new contract record. */
  create(input: Contract): Promise<Contract>;
  /** Updates an existing contract record. */
  update(id: string, input: Partial<Contract>): Promise<Contract>;
}
