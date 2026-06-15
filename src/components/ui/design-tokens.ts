export type Colors = {
  primaryDark: string
  primary: string
  primaryLight: string
  accent: string
  accentLight: string
  bg: string
  bgSecondary: string
  text: string
  textMuted: string
  border: string
  danger: string
  dangerLight: string
  warning: string
  warningLight: string
  success: string
  successLight: string
}

export type Spacing = {
  xs: string
  sm: string
  md: string
  lg: string
  xl: string
  '2xl': string
  '3xl': string
}

export type Radius = {
  sm: string
  md: string
  lg: string
  xl: string
}

export type Shadows = {
  sm: string
  md: string
  lg: string
  xl: string
  soft: string
}

export type Layout = {
  sidebarWidth: string
  headerHeight: string
}

export type DesignTokens = {
  colors: Colors
  spacing: Spacing
  radius: Radius
  shadows: Shadows
  fontSans: string
  layout: Layout
}

const cssVar = (name: string) => `var(${name})`

export const designTokens: DesignTokens = {
  colors: {
    primaryDark: cssVar('--color-primary-dark'),
    primary: cssVar('--color-primary'),
    primaryLight: cssVar('--color-primary-light'),
    accent: cssVar('--color-accent'),
    accentLight: cssVar('--color-accent-light'),
    bg: cssVar('--color-bg'),
    bgSecondary: cssVar('--color-bg-secondary'),
    text: cssVar('--color-text'),
    textMuted: cssVar('--color-text-muted'),
    border: cssVar('--color-border'),
    danger: cssVar('--color-danger'),
    dangerLight: cssVar('--color-danger-light'),
    warning: cssVar('--color-warning'),
    warningLight: cssVar('--color-warning-light'),
    success: cssVar('--color-success'),
    successLight: cssVar('--color-success-light')
  },
  spacing: {
    xs: cssVar('--spacing-xs'),
    sm: cssVar('--spacing-sm'),
    md: cssVar('--spacing-md'),
    lg: cssVar('--spacing-lg'),
    xl: cssVar('--spacing-xl'),
    '2xl': cssVar('--spacing-2xl'),
    '3xl': cssVar('--spacing-3xl')
  },
  radius: {
    sm: cssVar('--radius-sm'),
    md: cssVar('--radius-md'),
    lg: cssVar('--radius-lg'),
    xl: cssVar('--radius-xl')
  },
  shadows: {
    sm: cssVar('--shadow-sm'),
    md: cssVar('--shadow-md'),
    lg: cssVar('--shadow-lg'),
    xl: cssVar('--shadow-xl'),
    soft: cssVar('--shadow-soft')
  },
  fontSans: cssVar('--font-sans'),
  layout: {
    sidebarWidth: cssVar('--sidebar-width'),
    headerHeight: cssVar('--header-height')
  }
}

function resolveVarValue(value: string, computed: CSSStyleDeclaration) {
  const match = value.match(/var\((--[^)]+)\)/)
  if (match) {
    const name = match[1]
    return computed.getPropertyValue(name).trim() || value
  }
  return value
}

export function resolveTokens(): DesignTokens {
  if (typeof window === 'undefined') return designTokens
  const computed = getComputedStyle(document.documentElement)
  return {
    colors: {
      primaryDark: resolveVarValue(designTokens.colors.primaryDark, computed),
      primary: resolveVarValue(designTokens.colors.primary, computed),
      primaryLight: resolveVarValue(designTokens.colors.primaryLight, computed),
      accent: resolveVarValue(designTokens.colors.accent, computed),
      accentLight: resolveVarValue(designTokens.colors.accentLight, computed),
      bg: resolveVarValue(designTokens.colors.bg, computed),
      bgSecondary: resolveVarValue(designTokens.colors.bgSecondary, computed),
      text: resolveVarValue(designTokens.colors.text, computed),
      textMuted: resolveVarValue(designTokens.colors.textMuted, computed),
      border: resolveVarValue(designTokens.colors.border, computed),
      danger: resolveVarValue(designTokens.colors.danger, computed),
      dangerLight: resolveVarValue(designTokens.colors.dangerLight, computed),
      warning: resolveVarValue(designTokens.colors.warning, computed),
      warningLight: resolveVarValue(designTokens.colors.warningLight, computed),
      success: resolveVarValue(designTokens.colors.success, computed),
      successLight: resolveVarValue(designTokens.colors.successLight, computed)
    },
    spacing: {
      xs: resolveVarValue(designTokens.spacing.xs, computed),
      sm: resolveVarValue(designTokens.spacing.sm, computed),
      md: resolveVarValue(designTokens.spacing.md, computed),
      lg: resolveVarValue(designTokens.spacing.lg, computed),
      xl: resolveVarValue(designTokens.spacing.xl, computed),
      '2xl': resolveVarValue(designTokens.spacing['2xl'], computed),
      '3xl': resolveVarValue(designTokens.spacing['3xl'], computed)
    },
    radius: {
      sm: resolveVarValue(designTokens.radius.sm, computed),
      md: resolveVarValue(designTokens.radius.md, computed),
      lg: resolveVarValue(designTokens.radius.lg, computed),
      xl: resolveVarValue(designTokens.radius.xl, computed)
    },
    shadows: {
      sm: resolveVarValue(designTokens.shadows.sm, computed),
      md: resolveVarValue(designTokens.shadows.md, computed),
      lg: resolveVarValue(designTokens.shadows.lg, computed),
      xl: resolveVarValue(designTokens.shadows.xl, computed),
      soft: resolveVarValue(designTokens.shadows.soft, computed)
    },
    fontSans: resolveVarValue(designTokens.fontSans, computed),
    layout: {
      sidebarWidth: resolveVarValue(designTokens.layout.sidebarWidth, computed),
      headerHeight: resolveVarValue(designTokens.layout.headerHeight, computed)
    }
  }
}

export default designTokens
/**
 * Design System Tokens
 *
 * Centralized design token constants for programmatic use.
 * These complement Tailwind CSS classes and can be used in:
 * - Dynamic styles
 * - Component logic
 * - Animation values
 * - Conditional styling
 */

export const COLORS = {
  // Primary (Blue)
  primary: {
    dark: cssVar('--color-primary-dark'),
    base: cssVar('--color-primary'),
    light: cssVar('--color-primary-light'),
  },
  
  // Accent (Green)
  accent: {
    base: cssVar('--color-accent'),
    light: cssVar('--color-accent-light'),
  },
  
  // Neutral
  neutral: {
    bg: cssVar('--color-bg'),
    bgSecondary: cssVar('--color-bg-secondary'),
    text: cssVar('--color-text'),
    textMuted: cssVar('--color-text-muted'),
    border: cssVar('--color-border'),
  },
  
  // Status
  status: {
    danger: cssVar('--color-danger'),
    dangerLight: cssVar('--color-danger-light'),
    warning: cssVar('--color-warning'),
    warningLight: cssVar('--color-warning-light'),
    success: cssVar('--color-success'),
    successLight: cssVar('--color-success-light'),
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
  '3xl': 48,
} as const;

export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
} as const;

export const SHADOWS = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
  soft: '0 6px 20px rgba(16, 24, 40, 0.08)',
} as const;

export const TYPOGRAPHY = {
  fontFamily: 'Inter',
  fontSizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 32,
  },
  fontWeights: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
} as const;

export const LAYOUT = {
  sidebarWidth: 272,
  headerHeight: 64,
  contentMaxWidth: 1280,
} as const;

/**
 * Quick Access Helpers
 */

export const getSpacing = (size: keyof typeof SPACING): number => {
  return SPACING[size];
};

export const getSpacingPx = (size: keyof typeof SPACING): string => {
  return `${SPACING[size]}px`;
};

/**
 * Appointment Status Colors
 */
export const APPOINTMENT_STATUS_COLORS = {
  scheduled: COLORS.primary.base,
  completed: COLORS.status.success,
  canceled: COLORS.neutral.textMuted,
  no_show: COLORS.status.danger,
} as const;

/**
 * Badge/Badge Colors
 */
export const BADGE_COLORS = {
  primary: {
    bg: COLORS.primary.light,
    text: COLORS.primary.dark,
  },
  success: {
    bg: COLORS.status.successLight,
    text: COLORS.status.success,
  },
  warning: {
    bg: COLORS.status.warningLight,
    text: COLORS.status.warning,
  },
  danger: {
    bg: COLORS.status.dangerLight,
    text: COLORS.status.danger,
  },
} as const;
