import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      // Patrón intencional de hidratación cliente (leer localStorage al montar) y
      // timers de animación. La regla nueva los sobre-marca; quedan como warn.
      // Refactor opcional a useSyncExternalStore (no bloquea deploy).
      "react-hooks/set-state-in-effect": "warn",
    },
  },
]);

export default eslintConfig;
