# AGENTS.md

Website of Sai Murugan Trust, Kodambakkam, Chennai. Static Next.js (App Router) site with MDX pages and Tailwind CSS v4, hosted on Vercel. No database, backend or CMS.

## Commands

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # lint, typecheck, build, e2e
npm run test:live  # e2e against the live site; set BASE_URL for a preview
```

Run `npm run check` before saying a change is done, and report the result. GitHub Actions runs it on pull requests and on `main` (`.github/workflows/check.yml`).

- `npm run test:e2e` serves the last build (`next start`), so build first.
- Stop any server on port 3000 before testing. Playwright reuses it and would test stale or unrelated code.
- On a new machine, run `npx playwright install chromium` once.

## Layout

- `src/app/<route>/page.mdx`: one file per page, holding its `metadata` and content.
- `src/app/layout.tsx`: root metadata, header and footer.
- `src/app/sitemap.ts`, `src/app/robots.ts`: static SEO endpoints.
- `src/components/mdx/`: `Hero`, `Section`, `Photo`, `TextLink`. Registered in `src/mdx-components.tsx`, so MDX pages use the first three without importing; `TextLink` renders every Markdown link.
- `src/components/layout/`: `Header`, `Footer`, `NavLink` (marks the current page).
- `e2e/`: Playwright tests. `regression.spec.ts` covers routes, links and SEO; `site.spec.ts` covers metadata, the 404 page and phone layout.

## Rules

- **Never invent facts about the trust**: address, phone numbers, timings, bank or donation details, history, events or prices. Ask the owner. The address and phone numbers in `/contact` were supplied by the owner.
- **Do not change a URL slug** without adding a permanent redirect in `next.config.ts`.
- The canonical host is `https://www.saimurugantrust.org` (the non-www host redirects to it).
- Page titles already include "Sai Murugan Trust". Do not add `title.template`.
- Spellings: Sashtiapthapoorthi, Sathabishegam, Seemantham, Upanyasams. `Sastiapthapoorthi` appears once in SEO keywords on purpose.
- Keep every page statically generated.

- **Buttons** appear only in a page's `Hero`, for an action (call, directions, hall booking), never twice to the same place. Everywhere else use a text link. Phone, map and opening-hours values are in `src/lib/contact.ts`. Structured data is in `src/lib/schema.ts`. It repeats the address, mobile numbers and hours, which also appear in `Footer.tsx`, `/contact` and `contact.ts`: change them together.

## Adding a route

Update all of these:

1. `src/app/<route>/page.mdx`, with `title`, `description` and `alternates.canonical`.
   Add `openGraph: openGraph("/<route>")` from `src/lib/share.ts`.
2. `ROUTES` in `src/app/sitemap.ts`.
3. `ROUTES` in `e2e/regression.spec.ts`.
4. `src/components/layout/Header.tsx`, if it belongs in the navigation.

## Git and review

- Work on a branch. Do not push to `main` or merge without the owner's approval.
- The repository is public. Do not commit secrets or private details.
- A different model from the author reviews the diff. The reviewer reports findings and does not push.

## Known open items

- `/gallery` has no photos, so it is left out of the header and sitemap and marked `noindex`.

If a local `PROGRESS.md` exists, read it for the current state and next tasks, and update it after the work. It is internal: never commit it. `docs/` holds history and is not a task list.
