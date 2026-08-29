// De default `npm test`-run moet élke bedoelde suite ontdekken. De include
// dekt de hele `src`-boom (ook `src/proxy.test.ts` en
// `src/app/api/jarvis/route.test.ts`). `resolve.tsconfigPaths` zorgt voor
// de `@/*`-alias zonder externe plugin (Vite-native, conform de deprecation
// die Vite 7 meldde over vite-tsconfig-paths). jsdom-environment, want
// ChatWidget en andere componenttests hebben een DOM nodig. Het gezaghebbende
// testtotaal wordt afgedwongen door `scripts/verify-test-inventory.mjs`.
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    environment: "jsdom",
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    globals: true,
    setupFiles: ["./src/lib/test-setup.ts"],
  },
});
