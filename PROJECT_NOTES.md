# kolkataff.mobi — project notes

Last worked on: 2026-12-22. Status: paused.

## What this repo is

Static site for **kolkataff.mobi**. Single-command build (`node build.js`) emits 35 HTML pages into `dist/`. Cloudflare Pages is wired directly to this repo and rebuilds + deploys on every push to `main`.

Two content areas:

- **Kolkata Fatafat** — results, patti chart, timings, how-to-play, legal pages. 24 pages. Original purpose of the site.
- **Scam help** (`/scam-help/`) — 11-page cluster added 2026-12-22 targeting India scam/fraud keywords. Hub + 10 nested guides, covering: cyber fraud reporting, 1930 helpline, UPI complaints, West Bengal cyber crime, WhatsApp scams (incl. verification code takeover), Telegram scams (incl. task scam), OLX QR code scam, and an About page.

## Repo + deploy

- Git remote: `git@github-kolkataff:KolkataFFmobi/Kolkataff.mobi.git`
- SSH host alias: `github-kolkataff` → `~/.ssh/id_ed25519_kolkataff` (dedicated key for the KolkataFFmobi GitHub account, separate from the BitDrafter one).
- Cloudflare auto-deploys any push to `main`. No GitHub secret needed.
- `.github/workflows/auto-update.yml` polls public result sources every 5 min during IST result hours and pushes data updates on its own.
- `scripts/serve.js` → `npm run serve` → local static server on port 8787 for preview.

## Scam-help section — what's on the page

Every scam-help page has:
- Hero image (`<picture>` with SVG primary + PNG fallback, 1600×900) from `public/scam-help/<slug>.{svg,png}`.
- Multi-level breadcrumb.
- Author box: Organization author = "kolkataff.mobi editorial team", linked to `/scam-help/about/`.
- Independence disclaimer pill at the bottom.
- `Article` JSON-LD with author/publisher/datePublished/dateModified/image.
- Per-page `og:image` / `twitter:image` pointing at that page's own hero.
- Breadcrumb JSON-LD.
- "Scam Help" in the top nav and footer on every page site-wide.

## Build guardrails (don't trip these)

The build throws on any of these:
- Missing/stale `CONTENT_LASTMOD` fingerprint — after editing any content in `lib/content.js`, the build error prints the new hash; paste it in.
- Banned words site-wide (word-bounded): `tips`, `predict*`, `lucky`, `sure number`, `target number`, `ghosh babu`. Scam-help drafts used rewording (`tips → hot picks`).
- Every `<section>` needs `aria-labelledby` resolving to an id on the page.
- Every `<table>` needs a `<caption>`.
- Inline CSS budget: 12 KB (was 10 KB; raised to fit scam-help styles).
- Header + footer must be byte-identical across every page.
- All external links on scam-help are `rel="nofollow noopener" target="_blank"`.
- Only `.gov.in` for official-channel outbound links.

## Files that matter

- `build.js` — monolithic builder. Page inventory, render loop, all assertions, Article schema, CONTENT_LASTMOD table.
- `lib/content.js` — page bodies (title, description, h1, bodyHtml) including the 11 scam-help entries.
- `lib/css.js` — all inline CSS including the `sh-*` scam-help styles.
- `public/scam-help/` — 22 hero image files (11 SVG + 11 PNG).
- `public/_headers` — Cloudflare response headers incl. CSP.

Vault references:
- `/Users/virk/IamSEO/00 Inbox/Scam and fraud keywords — India volumes 2026-12-22.md`
- `/Users/virk/IamSEO/00 Inbox/Scam help site — page map and SERP research 2026-12-22.md`
- `/Users/virk/IamSEO/00 Inbox/Scam help site — internal links and semantic network 2026-12-22.md`
- `/Users/virk/IamSEO/00 Inbox/Draft page — *.md` — the 9 drafted child pages.

## How to resume

1. `cd /Users/virk/Documents/FF`
2. `git pull` (auto-update workflow commits daily).
3. Edit content in `lib/content.js` or add a new slug via the hub list + `PAGE_INVENTORY` + `CONTENT_LASTMOD` in `build.js`.
4. `node build.js` — will error with the new fingerprint if content changed.
5. `npm run serve` to preview at `http://localhost:8787/`.
6. Commit + push to `main`. Cloudflare deploys within 1-3 min.

## Why paused

User decision 2026-12-22: not confident scam-help content will rank on this domain (Fatafat/satta-adjacent domain history → thin topical trust for YMYL fraud queries). All 11 pages are live and indexable; no action needed to keep them up. If reversing the decision later: the two highest-value pages to request indexing in GSC first are the **UPI fraud complaint** page and the **1930 helpline** page (specific intent, low opinion surface, strongest competitive position).

If the decision is to kill the scam-help section instead: delete the scam-help entries from `lib/content.js`, remove the scam-help routes from `PAGE_INVENTORY` and `CONTENT_LASTMOD` in `build.js`, delete `public/scam-help/`, remove "Scam Help" from `NAV` and `FOOTER_COLUMNS`, revert the CSS budget to 10 KB, and push. Also 301 the URLs in `public/_redirects` if any traffic has arrived.
