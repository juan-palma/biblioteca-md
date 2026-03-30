# Current Session

## Current State
- New project initialized from master template
- Legacy Astro prototype identified in `apps/bitacora`
- `apps/bitacora` already runs on Astro `6.1.1` with successful `pnpm build`
- `astro-docs` MCP is now available in-session and has already been used to validate upgrade/content decisions
- Content contracts and upgrade backlog are documented in `docs/dev/06_contracts.md` and `docs/dev/07_tasks.md`
- The content layer now uses a single `library` collection with normalized section/document routing
- Local development server is confirmed at `http://127.0.0.1:4321/`

## Last Important Decision
- Keep the legacy frontmatter tolerated at schema level while the new collection/routing model is stabilized
- Remove `@astrojs/partytown` from the baseline because it had no real usage beyond config registration
- Consolidate documentation routing into `index + [...slug]` and generate TOC from `render(entry).headings`
- Keep the public home at `/` independent from the library index at `/documentacion`

## Current Stage
- Implementation / Validation

## Pending Tasks
- Add stronger contract validations for ordering, draft exclusion, section index guarantees and slug uniqueness
- Decide whether to hard-migrate frontmatter to the new contract or keep compatibility defaults longer
- Define the first MDX component allowlist and validation path
- Design and populate the public home at `/`
- Prepare GitHub remote and VPS domain/deploy path when infrastructure details are ready
- Keep `content-authoring-kit/` aligned with the real content contract as the model evolves
- Confirm local UX after moving docs navigation to persisted left rail + `localStorage`

## Risks / Blockers
- MDX component strategy is still only partially defined and requires allowlist implementation
- The new collection schema still tolerates legacy frontmatter, so some contract rules are not yet enforced strictly
- Ordering is currently derived from slug sorting because the content still lacks explicit `order`
- UI is now functional but still prototype-grade and not yet a finalized product design

## Files Touched
- `docs/dev/01_idea.md`
- `docs/dev/00_logbook.md`
- `docs/dev/02_scope.md`
- `docs/dev/04_use_cases.md`
- `docs/dev/05_architecture.md`
- `docs/dev/06_contracts.md`
- `docs/dev/07_tasks.md`
- `tracking/adrs/ADR-0001-content-navigation-source.md`
- `.codex/config.toml` reviewed
- `apps/bitacora/package.json`
- `apps/bitacora/pnpm-lock.yaml`
- `apps/bitacora/astro.config.mjs`
- `apps/bitacora/src/content.config.ts`
- `apps/bitacora/src/lib/library.ts`
- `apps/bitacora/src/pages/documentacion/index.astro`
- `apps/bitacora/src/pages/documentacion/[...slug].astro`
- `apps/bitacora/src/pages/index.astro`
- `content-authoring-kit/README.md`
- `content-authoring-kit/demo/section-demo/index.md`
- `content-authoring-kit/demo/section-demo/primer-documento.md`

## Latest Update
- The docs experience was refactored toward an Astro Docs style model: the left rail now uses `transition:persist`, section expansion is stored in `localStorage`, and theme selection now supports `Auto`, `Día`, and `Noche` with system preference sync.
- Theme tokens were extracted from `Layout.astro` into `apps/bitacora/src/styles/theme.css` so the palette can be edited from a single dedicated source.
