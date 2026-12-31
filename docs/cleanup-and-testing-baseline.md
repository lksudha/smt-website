# Cleanup, Refactoring & Testing Baseline

> **Baseline Commit:** `43f4371` (`Merge branch 'chore/audit-cleanup'` into `main`, 2026-11-27)  
> **Scope:** Verified repository state, Batches 1–3 cleanup commits (`96f2af5`, `868bc42`, `5f799a6`), Playwright E2E regression suite (`8c6f3d2`, `36d6283`), Neon → Hydrogen execution evaluation, and remaining open items.

---

## 1. Verified Current Architecture & Directory Structure

### Tech Stack (`package.json` & Configs)

| Layer | Package / File | Verified Version / Configuration |
| :--- | :--- | :--- |
| Framework | `next` | `16.1.6` (App Router) |
| UI Runtime | `react`, `react-dom` | `19.2.3` |
| MDX Pipeline | `@next/mdx`, `@mdx-js/loader`, `@mdx-js/react` | `^16.1.6`, `^3.1.1`, `^3.1.1` |
| Styling | `tailwindcss`, `@tailwindcss/postcss`, `postcss` | `^4.2.1`, `^4.2.1`, `^8.5.8` |
| Language & Linting | `typescript`, `eslint`, `eslint-config-next` | `^5`, `^9`, `16.1.6` |
| E2E Testing | `@playwright/test`, `playwright` | `^1.65.1` |
| Next.js Config | `next.config.ts` | `@next/mdx` (`extension: /\.mdx?$/`), `pageExtensions: ['ts', 'tsx', 'mdx']` |
| PostCSS / CSS | `postcss.config.mjs`, `src/app/globals.css` | `@tailwindcss/postcss` plugin + `@import "tailwindcss";` |
| MDX Components | `src/mdx-components.tsx` | Registers `Hero`, `Section`, and `LinkButton` globally |

### Current `src/` Directory Tree

```text
src/
├── mdx-components.tsx
├── components/
│   ├── layout/
│   │   ├── Footer.tsx
│   │   └── Header.tsx
│   └── mdx/
│       ├── Hero.tsx
│       ├── LinkButton.tsx
│       └── Section.tsx
└── app/
    ├── globals.css
    ├── layout.tsx
    ├── page.mdx                                # /
    ├── robots.ts                               # /robots.txt
    ├── sitemap.ts                              # /sitemap.xml
    ├── about/
    │   └── page.mdx                            # /about
    ├── contact/
    │   └── page.mdx                            # /contact
    ├── donations/
    │   └── page.mdx                            # /donations
    ├── events/
    │   └── page.mdx                            # /events
    ├── gallery/
    │   └── page.mdx                            # /gallery
    ├── hall-booking/
    │   └── page.mdx                            # /hall-booking
    ├── temple/
    │   └── page.mdx                            # /temple
    └── vedic-functions/
        ├── page.mdx                            # /vedic-functions
        ├── sashtiapthapoorthi/
        │   └── page.mdx                        # /vedic-functions/sashtiapthapoorthi
        ├── sathabishegam/
        │   └── page.mdx                        # /vedic-functions/sathabishegam
        └── seemantham/
            └── page.mdx                        # /vedic-functions/seemantham
```

- **Live Routes:** All 12 App Router MDX routes preserved 1:1 alongside static metadata endpoints (`/robots.txt`, `/sitemap.xml`).
- **Public Assets:** `public/images/temple.jpg` is the sole remaining file under `public/`.

---

## 2. Summary of Cleanup & Refactoring Changes (Batches 1–3)

### Batch 1 — Dead Code, Stubs & Unused Dependencies (`96f2af5`)
*23 files changed (+3 / -506 lines)*

- **Removed dead source files & empty directories:**
  - Deleted unused component `src/components/SectionTitle.tsx`.
  - Deleted dead Markdown loader `src/lib/content.ts`, `src/lib/types.ts`, and the empty `src/lib/` directory.
  - Deleted 11 orphaned files under `src/content/` (`aayushya-homam.mdx`, `contact.mdx`, `donations.mdx`, `events.mdx`, `hall-booking.mdx`, `sathabishegam.mdx`, `seemantham.mdx`, `temple.mdx`, `pages/home.mdx`, `events/skanda-sasti.md`, `events/skanda-sasti-2026.md`) and removed the empty `src/content/` and `src/styles/` directories.
  - Deleted 5 Next.js starter boilerplate SVGs from `public/` (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`), retaining `public/images/temple.jpg`.
- **Removed legacy configs:**
  - Deleted `tailwind.config.ts` (Tailwind v3 config ignored by Tailwind v4) and `postcss.config.js` (duplicate of `postcss.config.mjs`).
- **Uninstalled 5 unused npm packages:**
  - Removed `gray-matter`, `remark`, `remark-html`, `@tailwindcss/typography` (from `dependencies`) and `autoprefixer` (from `devDependencies`).

### Batch 2 — Layout Normalization, MDX Components & Canonical SEO (`868bc42`)
*21 files changed (+209 / -43 lines)*

- **Layout component normalization:**
  - Moved `src/components/Header.tsx` → `src/components/layout/Header.tsx` and `src/components/Footer.tsx` → `src/components/layout/Footer.tsx`; updated imports in `src/app/layout.tsx`.
- **MDX component standardization:**
  - `src/components/mdx/Hero.tsx`: Added `HeroCtaLink` to render `next/link` `<Link>` for internal/hash hrefs (`/` or `#`) and native `<a>` for external/protocol links (with `target="_blank" rel="noopener noreferrer"` for `http://`/`https://`); standardized CTA styling (`rounded-lg transition`).
  - `src/components/mdx/Section.tsx`: Added optional `id?: string` prop forwarded to `<section id={id} ...>` for in-page anchor targets.
  - `src/components/mdx/LinkButton.tsx`: Routed `http://`, `https://`, `tel:`, and `mailto:` through native `<a>` (adding `target="_blank" rel="noopener noreferrer"` for HTTP/HTTPS) and internal/hash links through `next/link` `<Link>`.
- **CSS cleanup:**
  - Removed unused `.prose-lite p` rule from `src/app/globals.css`.
- **Root metadata, per-page canonicals & SEO endpoints:**
  - Added `metadataBase: new URL("https://saimurugantrust.org")`, default `title`, `description`, and `openGraph` (`siteName`, `locale: "en_IN"`, `type: "website"`) in `src/app/layout.tsx`.
  - Standardized title separators (`|`), added `keywords` to the 4 routes previously missing them (`/`, `/about`, `/temple`, `/vedic-functions`), and added `alternates.canonical` across all 12 `page.mdx` files.
  - Created `src/app/robots.ts` and `src/app/sitemap.ts` (both with `export const dynamic = "force-static"`), advertising `https://saimurugantrust.org/sitemap.xml` and all 12 canonical routes.

### Batch 3 — Content, Anchor, CTA & List Fixes (`5f799a6`)
*12 files changed (+92 / -134 lines)*

- **Copy & ceremony spelling fixes:**
  - Fixed `panyasams (Spiritual Discourses)` → `Upanyasams (Spiritual Discourses)` in `src/app/page.mdx`.
  - Normalized `Sastiapthapoorthi` → `Sashtiapthapoorthi` across copy and `metadata.title`/`description` in `src/app/page.mdx`, `src/app/hall-booking/page.mdx`, `src/app/vedic-functions/page.mdx`, and `src/app/vedic-functions/sashtiapthapoorthi/page.mdx` (keeping `"Sastiapthapoorthi ceremony Chennai"` in `metadata.keywords` and preserving the `/vedic-functions/sashtiapthapoorthi` URL slug).
- **In-page anchor fixes:**
  - Added `id="upcoming-activities"` to `<Section title="Upcoming Activities">` on `/events`.
  - Added `id="gallery"` to `<Section title="Visual Record of Ceremonies">` on `/gallery` and updated self-referencing `#gallery` `<LinkButton>` links to `/events` and `/contact`.
- **Hero & section CTA deduplication:**
  - Deduplicated identical `/contact` + `/contact` Hero CTAs on 6 pages:
    - `/hall-booking`: `secondaryCta` → `/vedic-functions`
    - `/vedic-functions`, `/vedic-functions/sathabishegam`, `/vedic-functions/seemantham`: `secondaryCta` → `/hall-booking`
    - `/donations`: `secondaryCta` → `/about`
    - `/temple`: `secondaryCta` → `/events`
  - Added section `<LinkButton>` CTAs (`/hall-booking` and `/contact`) to `/vedic-functions/sashtiapthapoorthi`.
- **Markdown list normalization:**
  - Replaced raw HTML `<ul className="list-disc pl-6 space-y-2"><li>...</li></ul>` (and `<strong>`) blocks with standard Markdown `- ` bullets (and `**...**`) in `src/app/page.mdx`, `src/app/about/page.mdx`, `src/app/temple/page.mdx`, and `src/app/vedic-functions/page.mdx`.
- **`/contact` placeholder link mitigation:**
  - Replaced all three `tel:+91XXXXXXXXXX` hrefs in `src/app/contact/page.mdx` with `#contact-details` and added `id="contact-details"` to `<Section title="Contact Details" id="contact-details">`, keeping text placeholders intact pending trustee verification.

*(Follow-up commits prior to merge: `8c6f3d2` added the Playwright E2E regression suite; `36d6283` added Playwright output directories `/test-results/`, `/playwright-report/`, and `/blob-report/` to `.gitignore`.)*

---

## 3. End-to-End Regression Test Suite (`e2e/regression.spec.ts`)

### Configuration & Execution

- **Config:** `playwright.config.ts` runs tests from `./e2e` in parallel (`fullyParallel: true`) on Desktop Chrome (`chromium`), using `list` reporter, `trace: "on-first-retry"`, and `retries: process.env.CI ? 2 : 0`.
- **Server Lifecycle:** `webServer` executes `npm run start` against `http://localhost:3000` (`timeout: 60_000`, `reuseExistingServer: !process.env.CI`).
- **How to Run:**
  ```bash
  npm run build && npm run test:e2e
  ```

### Coverage Matrix (16 Playwright Tests)

| Test Group | Count | Assertions Verified |
| :--- | :---: | :--- |
| **Site-Wide Route, SEO & Link Regression** (parameterized over all 12 `ROUTES`) | 12 | • HTTP `200` status (`waitUntil: "networkidle"`)<br>• Non-empty `<main>` element<br>• Page `<title>` does not contain duplicated `"\| Sai Murugan Trust \| Sai Murugan Trust"` suffix<br>• `<link rel="canonical">` matches `https://saimurugantrust.org` (for `/`) or `https://saimurugantrust.org<route>` (optional trailing slash)<br>• Zero empty `"#"` anchors; all same-page `#anchor` targets exist in DOM<br>• Every internal `/...` link targets one of the 12 known `ROUTES`; every cross-page `/path#hash` target HTML contains `id="<hash>"`<br>• Zero broken placeholder `tel:` links (`a[href*="XXXXXXXXXX"]` count is `0`)<br>• Zero runtime `pageerror` or `console.error` events |
| **SEO Endpoints** (`robots.txt` & `sitemap.xml`) | 1 | • `GET /robots.txt` returns `200` and contains `Sitemap: https://saimurugantrust.org/sitemap.xml`<br>• `GET /sitemap.xml` returns `200` and contains `<loc>` entries for all 12 routes |
| **Batch 3: Homepage `Upanyasams` Spelling** | 1 | • `/` `<main>` text contains `"Upanyasams"` and does not match `/\bpanyasams\b/i` |
| **Batch 3: `/hall-booking` Hero CTA Deduplication** | 1 | • First `main section` on `/hall-booking` has at least one `<a>` and all Hero link `href`s are unique |
| **Batch 3: `/vedic-functions/sashtiapthapoorthi` Copy & CTAs** | 1 | • `<main>` contains `"Sashtiapthapoorthi"` and does not contain `"Sastiapthapoorthi"`<br>• Exactly 1 `main a[href="/hall-booking"]` and 2 `main a[href="/contact"]` (Hero + section CTA) |
| **Total** | **16** | Full static route, canonical SEO, link/anchor integrity, and Batch 3 regression coverage |

---

## 4. Neon → Hydrogen Workflow Evaluation

Based on `_audit/execution_plan.md`, `_audit/rework_log.md`, and git history across Batches 1–3:

### Plan-to-Execution Accuracy
- All **18 atomic tasks** across 3 batches (6 tasks per batch) were executed in planned order and committed as 3 clean, scoped commits (`96f2af5`, `868bc42`, `5f799a6`).
- The mandatory **URL Preservation Guardrail** held across all batches: all 12 live route slugs remained unchanged.

### Logged Rework & Plan-vs-Execution Adjustments (`_audit/rework_log.md`)
- **Batch 1:** No rework incidents logged.
- **Batch 2 (4 logged adjustments):**
  1. *`layout.tsx` title strategy (Task 2.4):* Exported a plain-string `metadata.title` instead of `title.template` because all 12 MDX pages already define full titles containing `"Sai Murugan Trust"`; prevented duplicate title suffixes.
  2. *Scope discipline on `sashtiapthapoorthi/page.mdx` (Task 2.5):* Normalized title separator and canonical URL in Batch 2 while deliberately deferring `Sastiapthapoorthi` spelling fixes to Batch 3 (Task 3.1).
  3. *Explicit static generation in `robots.ts` and `sitemap.ts` (Task 2.6):* Added `export const dynamic = "force-static"` (not in the original plan) and mapped `/` without a trailing slash to match Next.js canonical output.
  4. *Sandbox tooling constraints (Task 2.1 & Batch 2 Gate):* `git mv` could not lock `.git/index.lock` under the sandbox (resolved with `mv`), and `npm run build` hit `TurbopackInternalError: creating new process` inside the sandbox (passed cleanly outside the sandbox).
- **Batch 3 (3 logged adjustments):**
  1. *Line-number drift & grep substring trap (Task 3.1):* Batch 2 metadata additions shifted target line numbers in `src/app/page.mdx` (e.g., line 93 → 103). In addition, the plan's `! grep -rn "panyasams" src/app/` matched `"Upanyasams"` as a substring and required word-boundary verification (`! grep -rnw "panyasams" src/app/`).
  2. *Line-number drift & trustee-data fallback (Task 3.5):* Target lines in `src/app/contact/page.mdx` shifted by +3 lines after Batch 2. Because verified trustee contact details were not yet available, the planned `#contact-details` fallback was applied instead of fabricating phone/address data.
  3. *Sandbox registry block on `npx knip` (Task 3.6):* `knip` is not installed in `package.json`, so `npx knip` failed with `403 Forbidden` inside the sandbox; both `npm run build` and `npx knip` passed cleanly outside the sandbox.

### Build-Gate Effectiveness
- Running `npx tsc --noEmit`, `npm run lint`, `npm run build`, and `npx knip` (Batches 1 and 3) at every batch boundary prevented regressions from compounding across batches and confirmed clean static generation of all 12 routes plus `/robots.txt` and `/sitemap.xml`.
- **Process takeaways:** Multi-batch plans should reference symbols/text anchors rather than exact line numbers, use word-boundary flags (`-w`) in negative `grep` checks, and account for sandbox boundaries around `git mv`, Turbopack builds, and unpinned `npx` binaries.

---

## 5. Remaining Open Items

1. **Trustee Verification of `/contact` Placeholders (`src/app/contact/page.mdx`):**
   - Replace `[Door / Plot Number]` (line 37), `[Primary Phone Number]` (line 53), and `[Secondary Phone Number]` (line 54) with verified Trust office details.
   - Replace generic `https://maps.google.com` links (lines 28 and 43) with the verified Google Maps place URL for Sai Murugan Trust, Kodambakkam.
   - Replace temporary `#contact-details` CTA targets (lines 23, 58, and 90) with verified `tel:` links once confirmed by trustees.
2. **Mobile Navigation Overflow in `Header.tsx` (`src/components/layout/Header.tsx`):**
   - `<nav className="flex gap-6 text-sm font-medium">` renders 9 horizontal links inline without wrapping, responsive hiding, or a mobile menu drawer, causing horizontal overflow on narrow viewports.
3. **Integrate `public/images/temple.jpg` into `/gallery` (`src/app/gallery/page.mdx`):**
   - `public/images/temple.jpg` (201,495 bytes) is retained in `public/images/` but currently unreferenced in `src/`; `/gallery` remains text-only until temple/event photography is integrated (e.g., via `next/image`).
