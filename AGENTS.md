# AGENTS.md — carga-termica

## Project structure

- `src/core/` — HVAC thermal load calculation engine (RTS method, infiltration, latent load). Plain TypeScript, no framework.
- `src/web/carga-termica-frontend/` — React + Vite + Tailwind frontend (pnpm workspace member).
- `scripts/` — CLI report generators and batch test scripts (run via `tsx`).

## Commands (run from root)

| Command | Description |
|---------|-------------|
| `pnpm install` | Install all workspace deps |
| `pnpm test:unit` | Run vitest (core engine tests) |
| `pnpm test` | Alias for `pnpm -w test:unit` |
| `pnpm report` | Generate HVAC report: `pnpm report` -> runs `scripts/generate-report.ts` via tsx, writes `scripts/output/report.json` and `scripts/output/report_summary.csv` |
| `pnpm dev` | Start frontend dev server (`pnpm --dir src/web/carga-termica-frontend dev`) |
| `pnpm build` | Build frontend (`pnpm -F carga-termica-frontend build`) |
| `pnpm lint` | Lint frontend (`pnpm -F carga-termica-frontend lint`) |

## Testing

- Unit tests live in `src/core/__tests__/` (one file per module, no `__tests__` dir in frontend).
- Tests use plain vitest (no jest-dom, no testing-library).
- Run a single test file: `pnpm vitest run src/core/__tests__/rtsEngine.test.ts`

## Architecture notes

- **Entrypoint (core)**: `src/core/rtsEngine.ts` — exports `calculateLoads()`, `calculateCoolingLoad()`, `calculateHeatingLoad()`. All consume `BuildingConfig` from `src/core/interfaces.ts`.
- **Climate data**: `src/core/database.ts` exports `climaDB` (Record of cities keyed by lowercase name/region) and `materialesDB`. City keys are camelCase (e.g. `madrid`, `laHabana`, `santiagoDeCuba`).
- **ASHRAE materials**: Loaded from `src/core/materialsASHRAE.json` via `src/core/materialImporter.ts` and merged into `materialesDB`.
- **Variable naming**: Code is in Spanish (e.g. `calcularUValor`, `cargaInfiltracion`, `muros`, `ventanas`). Keep this convention.
- **Module system**: ESM (`"type": "module"` in root package.json). Imports use `.ts` extensions or extensionless with bundler resolution.

## Known quirks

- The frontend `src/web/carga-termica-frontend/` has its own separate `tsconfig.app.json` and `tsconfig.node.json`; root `tsconfig.json` only covers `src/core`.
- `pnpm report` reads first 20 cities from `climaDB` — edit `scripts/generate-report.ts` to change limit.
- `esbuild` builds require `allowBuilds: esbuild` in `pnpm-workspace.yaml` (already set).
- No CI workflows, formatter config, or pre-commit hooks present.
