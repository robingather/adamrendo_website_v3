import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

/* eslint-config-next 16 ships flat configs (React, hooks, Next and TS rules);
   `next lint` is gone in Next 16, so `npm run lint` runs `eslint .`. */
export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(['build/**', '.next/**', 'out/**', 'next-env.d.ts']),
  {
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { varsIgnorePattern: '^[A-Z_]' },
      ],
    },
  },
]);
