/** 仅服务 Web 的语义设计令牌，Tailwind 与 motion 共享同一事实源。 */
export const colors = {
  brand: { DEFAULT: '#fe2642', hover: '#ff7385', pressed: '#cd001b' },
  ink: {
    DEFAULT: '#0a0909',
    heading: 'rgba(0, 0, 0, 0.85)',
    secondary: 'rgba(0, 0, 0, 0.65)',
    tertiary: 'rgba(0, 0, 0, 0.44)',
    muted: '#90949e',
    inverse: '#ffffff',
  },
  surface: {
    DEFAULT: '#ffffff',
    subtle: '#e8e8e8',
    muted: '#f2f2f2',
    faint: '#f7f7f7',
    sidebar: '#f9f9f9',
    canvas: '#f8f8f8',
  },
  line: { strong: 'rgba(0, 0, 0, 0.25)', muted: '#dedede', subtle: '#f4f4f4' },
  fill: {
    rest: 'rgba(0, 0, 0, 0.05)',
    hover: 'rgba(0, 0, 0, 0.08)',
    selected: 'rgba(0, 0, 0, 0.1)',
    pressed: 'rgba(0, 0, 0, 0.12)',
    disabled: 'rgba(0, 0, 0, 0.08)',
  },
  scrim: {
    image: 'rgba(0, 0, 0, 0.18)',
    'image-hover': 'rgba(0, 0, 0, 0.36)',
    busy: 'rgba(0, 0, 0, 0.6)',
    control: 'rgba(0, 0, 0, 0.54)',
  },
  semantic: {
    success: '#10b981',
    warning: { DEFAULT: '#d36a00', surface: '#fff9cf' },
    danger: '#cd001b',
    info: '#3b82f6',
  },
} as const

export const uiColors = {
  background: colors.surface.DEFAULT,
  foreground: colors.ink.DEFAULT,
  border: colors.line.muted,
  input: colors.line.strong,
  ring: colors.brand.DEFAULT,
  primary: { DEFAULT: colors.brand.DEFAULT, foreground: colors.ink.inverse },
  secondary: { DEFAULT: colors.surface.subtle, foreground: colors.ink.DEFAULT },
  muted: { DEFAULT: colors.surface.muted, foreground: colors.ink.secondary },
  accent: { DEFAULT: colors.fill.rest, foreground: colors.ink.DEFAULT },
  destructive: { DEFAULT: colors.brand.pressed, foreground: colors.ink.inverse },
  card: { DEFAULT: colors.surface.DEFAULT, foreground: colors.ink.DEFAULT },
  popover: { DEFAULT: colors.surface.DEFAULT, foreground: colors.ink.DEFAULT },
} as const

export const radius = {
  none: '0',
  xs: '2px',
  sm: '4px',
  md: '8px',
  nav: '10px',
  lg: '12px',
  xl: '16px',
  pill: '9999px',
  full: '9999px',
} as const

export const spacing = {
  0: '0px',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  6: '24px',
  8: '32px',
  12: '48px',
  16: '64px',
} as const

export const fontSize = {
  '2xs': ['10px', { lineHeight: '12px' }],
  xs: ['12px', { lineHeight: '16px' }],
  sm: ['14px', { lineHeight: '20px' }],
  base: ['16px', { lineHeight: '22px' }],
  lg: ['18px', { lineHeight: '24px' }],
  xl: ['20px', { lineHeight: '28px' }],
  '2xl': ['24px', { lineHeight: '32px' }],
  '3xl': ['30px', { lineHeight: '38px' }],
  '4xl': ['36px', { lineHeight: '44px' }],
  'page-title': ['28px', { lineHeight: '36px' }],
} as const

export const fontFamily = {
  sans: [
    'system-ui',
    '-apple-system',
    'PingFang SC',
    'Noto Sans SC',
    'Microsoft YaHei',
    'sans-serif',
  ],
} as const

export const shadow = {
  sm: '0 1px 2px rgba(0, 0, 0, 0.04)',
  card: '0 1px 2px rgba(0, 0, 0, 0.04), 0 6px 18px -2px rgba(0, 0, 0, 0.08)',
  modal: '0 8px 24px -4px rgba(0, 0, 0, 0.08), 0 24px 64px -12px rgba(0, 0, 0, 0.16)',
  icon: '0 1px 2px rgba(0, 0, 0, 0.1), 0 4px 12px rgba(0, 0, 0, 0.14)',
} as const

export const layout = { sidebarWidth: '80px', contentMaxWidth: '1640px' } as const
export const breakpoints = {
  pad: '620px',
  'pad-lg': '820px',
  pc: '1040px',
  'pc-lg': '1280px',
} as const

type CubicBezier = [number, number, number, number]
export const motion: {
  duration: Record<'fast' | 'base' | 'slow', number>
  ease: Record<'standard' | 'out' | 'in', CubicBezier>
} = {
  duration: { fast: 0.15, base: 0.2, slow: 0.3 },
  ease: { standard: [0.4, 0, 0.2, 1], out: [0, 0, 0.2, 1], in: [0.4, 0, 1, 1] },
}

export const gradient = {
  brand: 'linear-gradient(127deg, #ff2567 2%, #fe7536 48%, #fea436 91%)',
  soft: 'linear-gradient(135deg, rgba(254, 38, 66, 0.12), rgba(254, 164, 54, 0.08))',
} as const
