import { defineConfig } from "vite-plus"
import preact from "@preact/preset-vite"
import linguiMacroPlugin from "@lingui/babel-plugin-lingui-macro"
import { lingui } from "@lingui/vite-plugin"

// https://vite.dev/config/
export default defineConfig({
  base: "./",
  plugins: [
    lingui(),
    preact({
      babel: {
        plugins: [linguiMacroPlugin],
      },
    }),
  ],
  fmt: { semi: false, printWidth: 120, proseWrap: "never" },
  lint: { options: { typeAware: true, typeCheck: true } },
  test: { include: ["src/**/*.test.ts"], testTimeout: 30_000 },
  staged: { "*": "vp check --no-error-on-unmatched-pattern" },
})
