# 06 - Contracts

## Purpose
Detailed API contracts, integration specifications, and data schemas.

## Internal Contracts

### Content Collection Contract

**Name:** `library`
**Source:** `src/content/documentacion/**/*.{md,mdx}`
**Astro mechanism:** build-time collection with a single `glob()` loader and Zod schema in `src/content.config.ts`
**Reasoning:** Astro current docs recommend defining build-time collections with `loader` + `schema`, and `glob()` is the native fit for local Markdown/MDX content. This contract replaces the current pattern of one collection per topic.

**Entry kinds:**
- `section-index`: topic landing document such as `astro-deploy/index.md`
- `doc`: standard content document such as `astro-deploy/preparacion.md`
- `demo`: MDX document that embeds approved interactive components

**Filesystem rules:**
- First-level directory under `documentacion/` defines the main section.
- Each section must contain exactly one `index.md` or `index.mdx`.
- Additional documents may exist at the section root or in nested folders.
- Nested folders are allowed for future growth, but initial navigation must support at least section -> document.
- Filename alone must not define business order.

**Generated identifiers:**
- `id`: Astro-generated collection id or explicit `slug` from frontmatter.
- `sectionSlug`: derived from the first path segment under `documentacion/`.
- `documentSlug`: derived from the full relative path without extension.
- `url`: `/documentacion/[...slug]` generated from `slug ?? documentSlug`.

**Required frontmatter for all entries:**
- `title: string`
- `description: string`
- `order: number`
- `status: 'draft' | 'published' | 'deprecated'`

**Required frontmatter for `section-index`:**
- `entryType: 'section-index'`

**Required frontmatter for `doc` and `demo`:**
- `entryType: 'doc' | 'demo'`

**Optional frontmatter:**
- `slug: string`
- `tags: string[]`
- `summary: string`
- `updatedAt: date`
- `toc: boolean`
- `hero: string`
- `componentSet: string`

**Business rules:**
- `section-index` is the canonical entry point for each section.
- Only `published` entries appear in production navigation.
- `draft` entries may be queryable in local development, but must be excluded from production route generation.
- Documents are ordered by `order` ascending, then `title` ascending as deterministic fallback because Astro does not guarantee collection order.
- `slug`, when present, must be unique across the collection.
- `demo` entries may only use approved MDX components from the project registry.

**Validation:**
- Build must fail when required frontmatter is missing or invalid.
- Build must fail if a section lacks an index document.
- Build must fail if two entries resolve to the same final URL.
- Build must fail if a `demo` references an unapproved component set.

### Navigation Model Contract

**Input:** `CollectionEntry<'library'>[]`
**Output:** normalized navigation tree consumed by pages/layouts

**Derived entities:**
- `LibrarySection`
- `LibraryDocument`
- `DocumentHeading`
- `BreadcrumbItem`

**LibrarySection schema:**
- `slug: string`
- `title: string`
- `description: string`
- `order: number`
- `status: 'draft' | 'published' | 'deprecated'`
- `indexEntryId: string`
- `documents: LibraryDocument[]`

**LibraryDocument schema:**
- `id: string`
- `sectionSlug: string`
- `slug: string`
- `url: string`
- `entryType: 'section-index' | 'doc' | 'demo'`
- `title: string`
- `description: string`
- `order: number`
- `status: 'draft' | 'published' | 'deprecated'`
- `tags: string[]`
- `updatedAt?: Date`

**Business rules:**
- Left navigation is always generated from the normalized model, never directly from ad hoc page queries.
- Current section must remain visible while reading a document.
- Breadcrumbs derive from section + document metadata, not from hardcoded route labels.
- Empty sections are invalid in content authoring and should surface as validation/build errors, not silent UI states.

### Document Rendering Contract

**Astro APIs:** `getCollection()`, `getEntry()`, `render()`
**Render output:** `<Content />`, `headings`, `remarkPluginFrontmatter`

**Rules:**
- Pages must render body content through Astro `render(entry)` instead of reading internal `rendered.html` fields ad hoc.
- Table of contents must be built from `headings` returned by `render()`.
- TOC shows only headings with depth `2` and `3` in the initial implementation.
- If no eligible headings exist, the right sidebar should collapse to a neutral state instead of rendering an empty list.
- Missing entries must be handled explicitly because `getEntry()` may return `undefined`.

### MDX Components Contract

**Mode:** allowlist
**Initial policy:** conservative

**Allowed categories in first implementation:**
- callouts
- tabs
- code demos with local static props
- embedded preview components with no remote secrets

**Forbidden without explicit approval:**
- arbitrary imports inside content
- components requiring server credentials
- components with uncontrolled client-side fetches
- components that mutate persistent state

**Resolution rules:**
- MDX components are registered centrally and passed to rendered content from a shared rendering layer.
- `componentSet` identifies the approved component bundle for a document when needed.
- Unsupported components fail validation or build before release.

### Route Contract

**Library index:** `/documentacion`
**Section landing:** `/documentacion/[sectionSlug]`
**Document route:** `/documentacion/[...slug]`

**Rules:**
- Routes must derive from normalized content ids/slugs.
- The route layer must not encode topic-specific collection names such as `astroDeploy` or `payloadDeploy`.
- Section landing and document rendering can share a catch-all strategy if it simplifies implementation, but the content contract remains the same.
- Any future trailing slash policy must be validated against Astro v6 behavior, especially for endpoints with file extensions.

### UI Interaction Contract

**Rule:** interactive states must not cause layout shifts.

**Applies to:**
- side navigation
- TOC links
- menus
- toggles
- tabs
- buttons
- hover, focus, active, selected and current states

**Forbidden for interactive state changes:**
- changing `font-size`
- changing `font-weight`
- changing `line-height`
- changing `padding` or `margin` when it affects layout flow
- any style change that pushes adjacent content or causes text wrapping changes

**Allowed state techniques:**
- color changes
- background changes
- border or inset shadow changes
- glow or opacity changes
- pseudo-elements with absolute positioning
- transforms only when they do not alter surrounding layout flow

**Reasoning:** sidebars and reading shells must remain visually stable while the user explores content. State feedback should be perceptible without moving surrounding elements.

### Theme Tokens Contract

**Source of truth:** `apps/bitacora/src/styles/theme.css`

**Rule:** the global visual palette must be edited from the dedicated theme file, not inline inside layouts or pages.

**Token groups:**
- `--sl-color-*`
  - Starlight-inspired base palette used as the visual foundation
- semantic project tokens such as `--surface`, `--text`, `--accent`, `--line`
  - aliases consumed by the app UI
- highlight tokens: `--highlight`, `--highlight-strong`, `--highlight-soft`
  - reserved for active states and intentionally separate from the base accent

**Editing guidance:**
- If the goal is to align with Astro/Starlight, adjust `--sl-color-*` first.
- If the goal is to tune only this project's UI without changing the base reference palette, adjust the semantic aliases.
- Do not merge `highlight` into the normal accent tokens; it is reserved for stronger active-state contrast.

## Upgrade Plan Contract

### Objective

Upgrade `apps/bitacora` from Astro `5.10.1` to Astro `6.x` with aligned official integrations, preserving build stability while preparing the content architecture refactor.

### Preconditions

- Node runtime verified at `22.12.0` or higher.
- Existing build baseline captured before dependency changes.
- Content contract approved as the target shape for refactor.

### Dependency Targets

- `astro` -> latest stable `6.x`
- `@astrojs/mdx` -> latest compatible `5.x`
- `@astrojs/sitemap` -> latest compatible `3.x`
- `@astrojs/svelte` -> latest compatible `8.x`
- `@astrojs/partytown` -> remove if no real runtime need exists
- `svelte` -> version compatible with the selected Astro integration

### Upgrade Steps

1. Refresh dependency versions using Astro official upgrade flow.
2. Reinstall dependencies and regenerate lockfile.
3. Run build and capture breakages.
4. Fix version-related breakages only.
5. Refactor content collection architecture from topic-specific collections to the single `library` collection.
6. Refactor routes to use normalized section/document resolution.
7. Re-run build and contract validation.

### Known Upgrade Risks

- Current pages rely on topic-specific collection names coming from frontmatter (`coleccion`), which conflicts with the target content contract.
- Current route generation reads internal rendered metadata patterns instead of using `render(entry)` as the stable rendering API.
- `@astrojs/partytown` may be unnecessary and should be justified before carrying it into the new baseline.
- Deterministic sorting must be implemented explicitly after querying collections.

### Validation Evidence Required

- `pnpm build` passes on Astro `6.x`
- At least one section index route renders correctly
- At least one standard document route renders correctly
- Nested routes derived from filesystem render correctly
- TOC is generated from `render(entry).headings`
- A draft document is excluded from production route generation

## External Integrations

- Astro official docs and upgrade guidance
- `@astrojs/mdx`
- `@astrojs/sitemap`
- `@astrojs/svelte`
- `@astrojs/partytown` removed from the current baseline

## Data Schemas

### Zod Schema Outline

```ts
const library = defineCollection({
  loader: glob({
    base: './src/content/documentacion',
    pattern: '**/*.{md,mdx}',
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number().int().nonnegative(),
    status: z.enum(['draft', 'published', 'deprecated']).default('published'),
    entryType: z.enum(['section-index', 'doc', 'demo']),
    slug: z.string().optional(),
    tags: z.array(z.string()).default([]),
    summary: z.string().optional(),
    updatedAt: z.coerce.date().optional(),
    toc: z.boolean().default(true),
    hero: z.string().optional(),
    componentSet: z.string().optional(),
  }),
});
```
