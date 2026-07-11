/**
 * Contract for the validation domain.
 */
export interface IValidationDomain {
  /** Validates a phone number string. */
  validatePhone(input: string): boolean;
  /** Validates that an amount is a positive finite number. */
  validateAmount(input: number): boolean;
  /** Validates that a financing duration is supported. */
  validateDuration(input: number): boolean;
  /** Validates that a down payment percentage is within a safe range. */
  validateDownPayment(input: number): boolean;
}
