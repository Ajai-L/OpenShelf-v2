export default [
  {
    ignores: ['dist', '.eslintignore'],
  },
  {
    files: ['**/*.{js,jsx,mjs,cjs,ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
    },
    rules: {
      semi: 'warn',
    },
  },
]
