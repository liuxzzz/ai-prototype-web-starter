import {
  breakpoints,
  colors,
  fontFamily,
  fontSize,
  gradient,
  layout,
  radius,
  shadow,
  spacing,
  uiColors,
} from './design-tokens'

export const tailwindTheme = {
  extend: {
    screens: breakpoints,
    colors: {
      brand: colors.brand,
      ink: colors.ink,
      surface: colors.surface,
      line: colors.line,
      fill: colors.fill,
      scrim: colors.scrim,
      success: colors.semantic.success,
      warning: colors.semantic.warning,
      danger: colors.semantic.danger,
      info: colors.semantic.info,
      ...uiColors,
    },
    borderRadius: radius,
    spacing: { ...spacing, sidebar: layout.sidebarWidth },
    maxWidth: { content: layout.contentMaxWidth },
    fontSize,
    fontFamily,
    boxShadow: shadow,
    backgroundImage: gradient,
  },
}
