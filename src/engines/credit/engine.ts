import type { CreditEvaluationInput, CreditEvaluationResult, CreditTier } from './types';

/**
 * Maps each credit tier to its evaluation details.
 */
const creditRules: Record<CreditTier, Omit<CreditEvaluationResult, 'guaranteeLevel' | 'riskScore'> & { guaranteeLevel: number; riskScore: number }> = {
  bronze: {
    creditLimit: 500,
    downPaymentPercent: 0.3,
    guaranteeLevel: 1,
    riskScore: 80,
  },
  silver: {
    creditLimit: 1000,
    downPaymentPercent: 0.3,
    guaranteeLevel: 2,
    riskScore: 60,
  },
  gold: {
    creditLimit: 2000,
    downPaymentPercent: 0.2,
    guaranteeLevel: 3,
    riskScore: 35,
  },
  platinum: {
    creditLimit: 5000,
    downPaymentPercent: 0.1,
    guaranteeLevel: 4,
    riskScore: 10,
  },
};

/**
 * Evaluates a credit tier and returns the associated credit profile.
 */
export function evaluateCredit(input: CreditEvaluationInput): CreditEvaluationResult {
  return creditRules[input.tier];
}
