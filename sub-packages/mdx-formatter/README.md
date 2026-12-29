# Formatter development

The formatter CLI and library declare Node.js 18 or later. Running the test,
watch or coverage scripts requires Node.js `^20.19.0 || ^22.12.0 || >=24.0.0`
to satisfy both Vitest 4 and Vite 8. This requirement applies only to development.

From the workspace root, install dependencies with `pnpm install --frozen-lockfile`
using pnpm 10. Run the formatter tests once with
`pnpm -C sub-packages/mdx-formatter test --run`.
