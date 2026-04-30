/**
 * 🎨 DESIGN SYSTEM - GLOBAL CONFIGURATION
 * This file serves as the single source of truth for all design tokens.
 * Import and use these throughout your app for consistency.
 */

// ============================================
// 1. COLOR SYSTEM (FINALIZED)
// ============================================
export const colors = {
  // Primary (Brand)
  primary: {
    blue: "#1E4DB7", // Main blue - buttons, headings highlight
    green: "#2FA84F", // CTA, success, growth
  },

  // Secondary
  secondary: {
    lightBlue: "#8FB9F5", // Arc, subtle accents
  },

  // Neutrals
  neutral: {
    bg: "#F8FAFC", // Background
    white: "#FFFFFF", // White
    border: "#E2E8F0", // Border
  },

  // Text Colors
  text: {
    heading: "#0F172A", // Heading
    body: "#475569", // Body text
    light: "#94A3B8", // Light text
  },
};

// ============================================
// 2. TYPOGRAPHY SYSTEM
// ============================================
export const typography = {
  fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  
  scale: {
    // Hero Heading
    hero: {
      size: "48px",
      weight: 700, // Bold
      lineHeight: 1.4,
    },
    
    // Section Heading
    h1: {
      size: "32px",
      weight: 600, // SemiBold
      lineHeight: 1.4,
    },
    
    // Card Title
    h2: {
      size: "20px",
      weight: 500, // Medium
      lineHeight: 1.5,
    },
    
    // Body Text (Default)
    body: {
      size: "16px",
      weight: 400, // Regular
      lineHeight: 1.6,
    },
    
    // Small Text
    small: {
      size: "14px",
      weight: 400, // Regular
      lineHeight: 1.5,
    },
  },
};

// ============================================
// 3. SPACING SYSTEM (8px BASE UNIT)
// ============================================
export const spacing = {
  xs: "8px",
  sm: "16px",
  md: "24px",
  lg: "32px",
  xl: "48px",
  xxl: "64px",
};

export const sectionSpacing = {
  between: "80px", // Between sections
  padding: "40px", // Inside section padding (min)
};

// ============================================
// 4. CONTAINER WIDTH
// ============================================
export const layout = {
  maxWidth: "1200px",
  containerPadding: spacing.lg, // 32px on sides
};

// ============================================
// 5. BORDER RADIUS
// ============================================
export const borderRadius = {
  button: "10px",
  card: "16px",
  input: "8px",
};

// ============================================
// 6. SHADOW SYSTEM (SUBTLE ONLY)
// ============================================
export const shadows = {
  card: "0px 4px 12px rgba(0, 0, 0, 0.05)",
  hover: "0px 8px 16px rgba(0, 0, 0, 0.08)",
};

// ============================================
// 7. BUTTON SYSTEM
// ============================================
export const buttons = {
  primary: {
    background: colors.primary.green,
    text: colors.neutral.white,
    padding: "12px 24px",
    borderRadius: borderRadius.button,
  },
  secondary: {
    border: colors.primary.blue,
    text: colors.primary.blue,
    background: "transparent",
    padding: "12px 24px",
    borderRadius: borderRadius.button,
  },
};

// ============================================
// 8. GRID SYSTEM
// ============================================
export const grid = {
  columns: 12,
  gap: spacing.md, // 24px
};

// ============================================
// 9. BREAKPOINTS (RESPONSIVE)
// ============================================
export const breakpoints = {
  mobile: "480px",
  tablet: "768px",
  desktop: "1024px",
  wide: "1280px",
};

/**
 * USAGE EXAMPLE:
 * 
 * import { colors, typography, spacing } from '@/config/design';
 * 
 * // In CSS:
 * color: ${colors.text.heading};
 * font-size: ${typography.scale.body.size};
 * padding: ${spacing.md};
 * 
 * // In React:
 * <div style={{ color: colors.primary.blue }}>
 *   <button style={{ 
 *     background: colors.primary.green,
 *     padding: buttons.primary.padding,
 *     borderRadius: buttons.primary.borderRadius
 *   }}>
 *     Click me
 *   </button>
 * </div>
 */
