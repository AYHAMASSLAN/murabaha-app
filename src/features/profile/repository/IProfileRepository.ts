import type { Customer, Employee, Admin } from '../../../shared/types';

/**
 * Repository contract for profile persistence operations.
 */
export interface IProfileRepository {
  /** Finds a customer profile by identifier. */
  findCustomerById(id: string): Promise<Customer | null>;
  /** Finds an employee profile by identifier. */
  findEmployeeById(id: string): Promise<Employee | null>;
  /** Finds an admin profile by identifier. */
  findAdminById(id: string): Promise<Admin | null>;
  /** Updates a customer profile. */
  updateCustomer(id: string, input: Partial<Customer>): Promise<Customer>;
  /** Updates an employee profile. */
  updateEmployee(id: string, input: Partial<Employee>): Promise<Employee>;
}
