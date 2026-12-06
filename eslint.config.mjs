// ESLint flat config for Next.js 16 (`next lint` was removed; run `eslint .`).
// Equivalent to the previous .eslintrc.json: Next's Core Web Vitals rules, the
// TypeScript rules, and `no-explicit-any` as a warning.
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "warn",
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "coverage/**",
    "next-env.d.ts",
  ]),
]);
