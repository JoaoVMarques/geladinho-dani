import globals from 'globals';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';

/** @type {import("eslint").ESLint.Config[]} */
export default [
  { ignores: ['dist', 'eslint.config.js'] },

  js.configs.recommended,
  ...tseslint.configs.recommended,

  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],

      /* ===========================
       * 🧼 ESTILO & FORMATAÇÃO
       * =========================== */
      'quotes': ['error', 'single', { avoidEscape: true }],
      'semi': ['error', 'always'],
      'indent': ['error', 2],
      'max-len': [
        'error',
        {
          code: 100,
          tabWidth: 2,
          ignoreComments: true,
          ignoreUrls: true,
          ignoreTemplateLiterals: true,
        },
      ],
      'no-trailing-spaces': 'error',
      'no-multiple-empty-lines': ['error', { max: 1 }],
      'comma-spacing': ['error', { before: false, after: true }],
      'comma-dangle': ['error', 'always-multiline'],
      'space-infix-ops': 'error',
      'operator-linebreak': ['error', 'before'],
      'keyword-spacing': ['error', { before: true, after: true }],
      'jsx-quotes': ['error', 'prefer-double'],

      /* ===========================
       * 📐 CONSISTÊNCIA DE CÓDIGO
       * =========================== */
      'eqeqeq': ['error', 'always'],
      'curly': ['error', 'all'],
      'one-var': ['error', 'never'],
      'no-unreachable': 'error',
      'space-before-blocks': ['error', 'always'],
      '@typescript-eslint/no-explicit-any': 'error',

      /* ===========================
       * 🧠 PRAGMATISMO (DEV EXPERIENCE)
       * =========================== */
      'no-console': 'off',
      'consistent-return': 'off',
      'linebreak-style': 'off',
    },
  },
];