import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

// Next.js 16 removed the `next lint` command in favor of running ESLint
// directly, and ESLint 10 dropped support for the legacy .eslintrc.*
// format entirely — so this project ships flat config from day one.
// Run with: npm run lint
export default defineConfig([
  globalIgnores([".next/**", "out/**", "build/**", "node_modules/**"]),
  {
    name: "caliber/next-core-web-vitals",
    extends: [nextVitals],
  },
  {
    name: "caliber/project-overrides",
    files: ["**/*.{js,jsx}"],
    rules: {
      "react/no-unescaped-entities": "off",
    },
  },
]);
