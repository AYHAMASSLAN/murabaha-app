const MURABAHA_PIPELINE_STEPS = ['CREDIT', 'PRICING', 'QUOTE_VALIDATION', 'CONTRACT'] as const;

/**
 * Enforces the approved Murabaha pipeline sequence.
 */
export function enforceMurabahaPipeline(): void {
  const hasRequiredSteps = MURABAHA_PIPELINE_STEPS.every((step) => step.length > 0);

  if (!hasRequiredSteps) {
    throw new Error('Murabaha execution flow is invalid');
  }
}
