// Standalone Vitest config voor pure logica-tests (src/lib) -- geen
// React/jsdom nodig zolang er geen componenttests bijkomen. Zelfde
// path-alias-aanpak als de zusterrepo reza-legal-app/vitest.config.ts.
import { defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    environment: "node",
  },
});
