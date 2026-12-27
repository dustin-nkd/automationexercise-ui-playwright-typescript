import js from '@eslint/js';
import playwright from 'eslint-plugin-playwright';
import tseslint from 'typescript-eslint';

export default tseslint.config(
    {
        ignores: [
            'node_modules/**',
            'dist/**',
            'playwright-report/**',
            'test-results/**',
            'allure-results/**',
            'allure-report/**',
            'blob-report/**',
            '.kilo/**',
        ],
    },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    {
        files: ['tests/**/*.ts'],
        ...playwright.configs['flat/recommended'],
        rules: {
            ...playwright.configs['flat/recommended'].rules,
            // Assertions are encapsulated in Page Object / Component methods (e.g. expectLoaded()).
            'playwright/expect-expect': 'off',
            // Keep official Automation Exercise titles ("Test Case N: ...") verbatim.
            'playwright/valid-title': 'off',
        },
    },
    {
        files: ['src/**/*.ts', 'tests/**/*.ts', 'playwright.config.ts'],
        rules: {
            '@typescript-eslint/no-explicit-any': 'error',
        },
    },
);
