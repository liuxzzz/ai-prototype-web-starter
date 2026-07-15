// @ts-check
import js from '@eslint/js'
import importPlugin from 'eslint-plugin-import'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import prettier from 'eslint-config-prettier'
import globals from 'globals'
import tseslint from 'typescript-eslint'

const FSD_LAYERS = ['app', 'pages', 'widgets', 'features', 'entities', 'shared']
const fsdZones = FSD_LAYERS.flatMap((layer, index) => {
  const upperLayers = FSD_LAYERS.slice(0, index)
  if (upperLayers.length === 0) return []
  return [
    {
      target: `./src/${layer}`,
      from: upperLayers.map((upperLayer) => `./src/${upperLayer}`),
      message: `${layer}/ 只能依赖更低的 FSD 层。`,
    },
  ]
})

export default tseslint.config(
  { ignores: ['node_modules/**', 'dist/**', 'coverage/**', '*.d.ts'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx,js,jsx,mjs,cjs}'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: {
      import: importPlugin,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    settings: {
      'import/resolver': {
        typescript: { alwaysTryTypes: true, project: ['tsconfig.json'] },
      },
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'react-refresh/only-export-components': [
        'warn',
        {
          allowConstantExport: true,
          allowExportNames: ['badgeVariants', 'buttonVariants', 'tabsListVariants'],
        },
      ],
      'import/no-restricted-paths': ['error', { zones: fsdZones }],
    },
  },
  prettier,
)
