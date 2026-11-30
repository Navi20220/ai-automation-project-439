import js from '@eslint/js';
import globals from 'globals';

export default [
  {
    ignores: [
      'company-files/**',
      'node_modules/**',
      'out/**',
    ],
  },
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.node,
      },
    },
  },
];