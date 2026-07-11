import type { Admin, Employee, Customer } from '../../../shared/types';

/**
 * Repository contract for administrative persistence operations.
 */
export interface IAdminRepository {
  /** Lists all admin users. */
  listAdmins(): Promise<Admin[]>;
  /** Lists all employees. */
  listEmployees(): Promise<Employee[]>;
  /** Lists all customers. */
  listCustomers(): Promise<Customer[]>;
  /** Creates a new employee. */
  createEmployee(input: Employee): Promise<Employee>;
  /** Updates an existing employee. */
  updateEmployee(id: string, input: Partial<Employee>): Promise<Employee>;
}
