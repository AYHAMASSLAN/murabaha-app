/**
 * Light theme definition.
 */
import { colors } from '../../shared/constants/colors';
import { radius } from '../../shared/constants/radius';
import { shadows } from '../../shared/constants/shadows';
import { spacing } from '../../shared/constants/spacing';
import { typography } from '../../shared/constants/typography';

export const lightTheme = {
  /** Color palette for the light theme. */
  colors,
  /** Border radius tokens. */
  radius,
  /** Shadow tokens. */
  shadows,
  /** Spacing tokens. */
  spacing,
  /** Typography tokens. */
  typography,
} as const;
