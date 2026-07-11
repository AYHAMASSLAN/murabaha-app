import type { Request } from '../../../shared/types';

/**
 * Repository contract for request persistence operations.
 */
export interface IRequestRepository {
  /** Finds a request by its identifier. */
  findById(id: string): Promise<Request | null>;
  /** Lists requests for a customer. */
  listByCustomerId(customerId: string): Promise<Request[]>;
  /** Creates a new request record. */
  create(input: Request): Promise<Request>;
  /** Updates an existing request record. */
  update(id: string, input: Partial<Request>): Promise<Request>;
}
