// Path-alias-aanpak via vite-tsconfig-paths, zelfde als zusterrepo
// reza-legal-app/vitest.config.ts. jsdom-environment want ChatWidget
// en andere componenttests (React Testing Library) hebben een DOM nodig.
import { defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    environment: "jsdom",
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    globals: true,
    setupFiles: ["./src/lib/test-setup.ts"],
  },
});
