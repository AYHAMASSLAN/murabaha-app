/**
 * Supported installment durations for pricing scenarios.
 */
export const INSTALLMENT_DURATIONS = [6, 12, 18] as const;

/**
 * Supported product categories.
 */
export const PRODUCT_CATEGORIES = {
  phones: 'phones',
  laptops: 'laptops',
  home_appliances: 'home_appliances',
  accessories: 'accessories',
} as const;

/**
 * Supported credit tiers.
 */
export const CREDIT_TIERS = {
  bronze: 'bronze',
  silver: 'silver',
  gold: 'gold',
  platinum: 'platinum',
} as const;

/**
 * Profit margin matrix by product category and installment duration.
 */
export const PROFIT_MARGIN_MATRIX = {
  phones: {
    6: 0.18,
    12: 0.22,
    18: 0.25,
  },
  laptops: {
    6: 0.22,
    12: 0.26,
    18: 0.3,
  },
  home_appliances: {
    6: 0.28,
    12: 0.32,
    18: 0.35,
  },
  accessories: {
    6: 0.25,
    12: 0.25,
    18: 0.25,
  },
} as const;

/**
 * Minimum down payment rates by credit tier.
 */
export const MIN_DOWN_PAYMENT = {
  bronze: 0.3,
  silver: 0.3,
  gold: 0.2,
  platinum: 0.1,
} as const;
