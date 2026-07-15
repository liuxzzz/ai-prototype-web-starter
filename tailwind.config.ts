import type { Config } from 'tailwindcss'
import { tailwindTheme } from './src/shared/config/tailwind-theme'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: tailwindTheme,
} satisfies Config
