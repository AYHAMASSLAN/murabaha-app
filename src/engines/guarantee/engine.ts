export interface GuaranteeInput {
  /** Base guarantee amount required for the product. */
  readonly baseGuaranteeUsd: number;
  /** Additional guarantee percentage based on the category. */
  readonly categoryBoostPercent: number;
  /** Duration in months for the financing term. */
  readonly durationMonths: number;
}

export interface GuaranteeResult {
  /** Base guarantee amount. */
  readonly baseGuaranteeUsd: number;
  /** Additional guarantee amount. */
  readonly additionalGuaranteeUsd: number;
  /** Total guarantee amount. */
  readonly totalGuaranteeUsd: number;
  /** Final guarantee duration in months. */
  readonly durationMonths: number;
}

/**
 * Calculates the guarantee requirements for a product and financing term.
 */
export function calculateGuarantee(input: GuaranteeInput): GuaranteeResult {
  const additionalGuaranteeUsd = input.baseGuaranteeUsd * input.categoryBoostPercent;
  const totalGuaranteeUsd = input.baseGuaranteeUsd + additionalGuaranteeUsd;

  return {
    baseGuaranteeUsd: input.baseGuaranteeUsd,
    additionalGuaranteeUsd,
    totalGuaranteeUsd,
    durationMonths: input.durationMonths,
  };
}
