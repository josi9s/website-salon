import { defineConfig, globalIgnores } from "eslint/config";
import extendS from "@abasync/eslint-config/next";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...extendS,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
