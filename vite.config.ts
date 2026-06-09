import { defineConfig } from "vite-plus";

export default defineConfig({
  pack: {
    entry: ["src/index.ts"],
    format: ["esm"],
    dts: {
      tsgo: true,
    },
    exports: true,
    deps: {
      alwaysBundle: ["scule", "@pkgjs/parseargs"],
    },
  },
  test: {
    typecheck: {
      enabled: true,
    },
    coverage: {
      reporter: ["text", "clover", "json"],
      include: ["src/**/*.ts"],
    },
  },
  lint: {
    plugins: ["unicorn", "typescript", "oxc"],
    rules: {},
  },
  fmt: {},
});
