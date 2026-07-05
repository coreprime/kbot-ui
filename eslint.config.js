import js from '@eslint/js'
import globals from 'globals'

// Standalone ESLint flat config for @coreprime/kbot-ui.
export default [
  { ignores: ['dist/**', 'storybook-static/**'] },
  js.configs.recommended,
  {
    // Node-side test harness + Storybook config run under Node.
    files: ['test/**/*.js', '.storybook/**/*.js'],
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: 'module',
      globals: { ...globals.node, ...globals.browser },
    },
  },
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: 'module',
      globals: { ...globals.browser },
    },
    rules: {
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'no-empty': ['warn', { allowEmptyCatch: true }],
    },
  },
]
