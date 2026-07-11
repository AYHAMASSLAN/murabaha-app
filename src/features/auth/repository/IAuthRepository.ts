import type { Admin, Customer, Employee } from '../../../shared/types';

/**
 * Repository contract for authentication-related persistence operations.
 */
export interface IAuthRepository {
  /** Signs a user in with email and password. */
  signIn(input: { email: string; password: string }): Promise<Customer | null>;
  /** Registers a new user account. */
  signUp(input: { email: string; password: string; fullName: string; phone?: string }): Promise<Customer | null>;
  /** Signs the current user out. */
  signOut(): Promise<void>;
  /** Retrieves the currently authenticated user. */
  getCurrentUser(): Promise<Customer | null>;
  /** Retrieves the current authentication session. */
  getCurrentSession(): Promise<{ accessToken: string | null; refreshToken: string | null } | null>;
  /** Refreshes the current authentication session. */
  refreshSession(): Promise<{ accessToken: string | null; refreshToken: string | null } | null>;
  /** Finds an admin by its identifier. */
  findAdminById(id: string): Promise<Admin | null>;
  /** Finds an employee by its identifier. */
  findEmployeeById(id: string): Promise<Employee | null>;
  /** Finds a customer by its identifier. */
  findCustomerById(id: string): Promise<Customer | null>;
  /** Creates a new customer record. */
  createCustomer(input: Customer): Promise<Customer>;
  /** Updates an existing customer record. */
  updateCustomer(id: string, input: Partial<Customer>): Promise<Customer>;
}
