import { VALIDATION_RANGES } from './constants';

/**
 * Validates a phone number string.
 */
export function validatePhone(input: string): boolean {
  return /^[+]?\d{7,15}$/.test(input);
}

/**
 * Validates that an amount is a positive finite number.
 */
export function validateAmount(input: number): boolean {
  return Number.isFinite(input) && input > VALIDATION_RANGES.minAmount;
}

/**
 * Validates that a financing duration is supported.
 */
export function validateDuration(input: number): boolean {
  return VALIDATION_RANGES.supportedDurations.includes(input as number);
}

/**
 * Validates that a down payment percentage is within a safe range.
 */
export function validateDownPayment(input: number): boolean {
  return Number.isFinite(input) && input >= VALIDATION_RANGES.minAmount && input <= VALIDATION_RANGES.maxDownPaymentPercent;
}
