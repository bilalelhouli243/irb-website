# IRB TIPPERS

Professional, photo-led website for operator-provided Posi-Track, Bobcat smudge bar, 1.7T excavator, tandem tipper, and site preparation services, with a public quote form. The operator has 15+ years of experience across services.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

_Populate as you build — short repo map plus pointers to the source-of-truth file for DB schema, API contracts, theme files, etc._

## Architecture decisions

_Populate as you build — non-obvious choices a reader couldn't infer from the code (3-5 bullets)._

## Product

_Describe the high-level user-facing capabilities of this app once they exist._

## User preferences

- Business name is IRB TIPPERS.
- Describe the business as providing Posi-Track, Bobcat smudge bar, 1.7T excavator, tipper and site preparation services, not equipment hire.
- Describe the 1.7T excavator as suitable for trenching, digging and light excavation jobs.
- An operator carries out every service; do not suggest self-drive.
- State that the professional machine operator has 15+ years of experience across all services.
- Describe the Bobcat/Posi-Track operator as a smudge bar operator with 15+ years of experience.
- Use yellow, blue and white as centralized website colors.
- Machinery images are representative only; keep the work gallery reserved for real IRB TIPPERS projects.
- Public quote form supports optional job photos.
- Business phone number: 0410 935 061.
- Business service area: Melbourne.
- Email has not been supplied; do not invent it.

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
