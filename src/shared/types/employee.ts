/**
 * Represents an employee in the Murabaha domain.
 */
export interface Employee {
  /** Unique employee identifier. */
  readonly id: string;
  /** Employee name. */
  readonly name: string;
  /** Employee phone number. */
  readonly phone: string;
  /** Employee role. */
  readonly role: string;
}
