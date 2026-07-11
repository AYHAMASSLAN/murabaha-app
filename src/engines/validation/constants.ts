/**
 * Default validation ranges for the validation domain.
 */
export const VALIDATION_RANGES = {
  supportedDurations: [6, 12, 18] as number[],
  minAmount: 0,
  maxDownPaymentPercent: 1,
} as const;
