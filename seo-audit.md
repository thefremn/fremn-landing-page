# FREMN SEO Audit Report

**Site:** FREMN — AI receptionist for dental & outpatient clinics  
**URL (audited):** `http://localhost:3000` (dev server); canonical base `https://fremn.com`  
**Stack:** Next.js 16 (App Router) + TypeScript + Tailwind CSS v4  
**Status:** Report only — no files changed.  
**Method:** Rendered HTML inspected via `curl` against the running dev server, plus full source review of `src/app/`, `public/`, and shared components.

---

## 1. Summary

**Overall state:** The site has a solid technical foundation — `metadataBase` is set (`https://fremn.com`), canonicals are correct on indexable pages, `sitemap.xml` and `robots.txt` are present and valid, JSON-LD structured data is injected via `JSON.stringify`, Open Graph image is the correct 1200×630 size, `lang="en-IN"` is set, and primary copy (hero, How It Works, footer) exists in the initial server-rendered HTML.

**Main weaknesses:** the `/demo` route (no `<h1>`, 25-char title, no canonical, inherits root OG tags), the home page meta description (197 chars, over the 160 max) which is duplicated onto `/demo` and `/demo/view`, blog post titles that can exceed 60 chars, short titles (12–15 chars) on About/Careers/Team/Blog, and root-level JSON-LD injected on every page where it's contextually wrong.

**Top 5 issues:**
1. Home meta description is 197 chars (>160 max) and is duplicated onto `/demo` and `/demo/view`.
2. `/demo` has no `<h1>`, a 25-char title (<30 min), no canonical, and inherits root OG/Twitter tags.
3. `/demo` and `/demo/view` inherit the root's OG/Twitter title/description/image instead of their own.
4. Blog post titles can exceed 60 chars (example: 77 chars).
5. Root JSON-LD (SoftwareApplication/Organization/ItemList/FAQPage) is injected on every page, including `/demo`, `/blog/[slug]`, and legal pages where it's contextually wrong.

---

## 2. Route Inventory Table

| Route | File | Server/Client | Static? | Indexable | Title (chars) | Desc length | Canonical | OG image |
|-------|------|---------------|---------|-----------|---------------|-------------|-----------|----------|
| `/` | `src/app/page.tsx` | Server | Yes (SSG) | Yes | "FREMN — AI Receptionist for OPD Clinics in India" (48) | 197 | https://fremn.com | fremn.com/og-image.jpg |
| `/demo` | `src/app/demo/page.tsx` | Server | Yes | **No** (noindex, nofollow) | "Personalized Demo \| FREMN" (25) | 197 (inherited) | *none* | fremn.com/og-image.jpg (inherited) |
| `/demo/view` | `src/app/demo/view/page.tsx` | Server | Yes | **No** (noindex, nofollow) | "Your Personalized Demo \| FREMN" (30) | 197 (inherited) | *none* | fremn.com/og-image.jpg (inherited) |
| `/about` | `src/app/(info)/about/page.tsx` | Server | Yes | Yes | "About \| FREMN" (13) | 90 | https://fremn.com/about | fremn.com/og-image.jpg |
| `/careers` | `src/app/(info)/careers/page.tsx` | Server | No* (Supabase fetch) | Yes | "Careers \| FREMN" (15) | 69 | https://fremn.com/careers | fremn.com/og-image.jpg |
| `/team` | `src/app/(info)/team/page.tsx` | Server | Yes | Yes | "Team \| FREMN" (12) | 22 | https://fremn.com/team | fremn.com/og-image.jpg |
| `/blog` | `src/app/(info)/blog/page.tsx` | Server | No* (Supabase fetch) | Yes | "Blog \| FREMN" (12) | 87 | https://fremn.com/blog | fremn.com/og-image.jpg |
| `/blog/[slug]` | `src/app/(info)/blog/[slug]/page.tsx` | Server | No* | Yes | dynamic (e.g. 77) | dynamic (e.g. 150) | https://fremn.com/blog/<slug> | fremn.com/og-image.jpg |
| `/privacy-policy` | `src/app/(legal)/privacy-policy/page.tsx` | Server | Yes | Yes | "Privacy Policy \| FREMN" (22) | 149 | https://fremn.com/privacy-policy | fremn.com/og-image.jpg |
| `/terms-of-service` | `src/app/(legal)/terms-of-service/page.tsx` | Server | Yes | Yes | "Terms of Service \| FREMN" (24) | 127 | https://fremn.com/terms-of-service | fremn.com/og-image.jpg |
| `/dpdp-compliance` | `src/app/(legal)/dpdp-compliance/page.tsx` | Server | Yes | Yes | "DPDP Compliance \| FREMN" (23) | 118 | https://fremn.com/dpdp-compliance | fremn.com/og-image.jpg |
| 404 | Next.js default (no `app/not-found.tsx`) | — | — | No (noindex) | "404: This page could not be found." (34) | 197 (inherited) | *none* | fremn.com/og-image.jpg |

\* `careers` and `blog` fetch from Supabase at request time; rendered server-side. All other pages are statically generated.

**Indexing intent:** `/demo` and `/demo/view` correctly carry `robots: { index: false, follow: false }`. All other public routes are indexable. No accidental `noindex` on indexable pages (verified in rendered HTML + code).

**Canonical base URL:** `https://fremn.com` (root layout `metadataBase`). No hard-coded `localhost`, `staging`, or `preview` domains found in `src/`.

**Sitemap/robots:** `src/app/sitemap.ts` lists 8 static URLs + 6 blog posts, all absolute `https://fremn.com/...`, each once. It excludes `/demo` and `/demo/view` (correct, they're noindexed). `robots.txt` allows `/`, disallows `/api/` and `/_next/`, points to `https://fremn.com/sitemap.xml`. Does not block important pages.

---

## 3. Findings Table (work through one by one)

| ID | Category | Severity | Page / File | Evidence | Recommended fix | Effort | Status |
|----|----------|----------|-------------|----------|-----------------|--------|--------|
| F-01 | Headings | High | `/demo` <br> `src/app/demo/page.tsx:17` | Rendered `/demo` HTML has **0 `<h1>`**; page uses `<h2>` ("Build your personalized demo"). | Add an `<h1>` (e.g. "Build your personalized clinic demo — FREMN AI receptionist"). | S | ☐ |
| F-02 | Title | High | `/demo` <br> `src/app/demo/page.tsx:7` | Title `"Personalized Demo \| FREMN"` = **25 chars** (< 30 min), no primary term. | Rewrite to 30–60 chars incl. "AI receptionist" / "clinic demo". | S | ☐ |
| F-03 | Canonical | Medium | `/demo` <br> `src/app/demo/page.tsx` | No `<link rel="canonical">` in rendered `/demo` HTML. | Set `alternates.canonical: "https://fremn.com/demo"`. | S | ☐ |
| F-04 | Description | High | `/` <br> `src/app/layout.tsx:23` | Home description = **197 chars** (> 160 max). | Shorten to 120–160 chars. | S | ☐ |
| F-05 | Description | High | `/demo`, `/demo/view` <br> `src/app/layout.tsx` (root) | Both pages inherit the root's **197-char** description (duplicate of home, too long). | Write unique 120–160 char descriptions for `/demo` and `/demo/view`. | S | ☐ |
| F-06 | Open Graph/Twitter | High | `/demo`, `/demo/view` <br> `src/app/layout.tsx:66-92` | Both pages inherit root's `og:title` (home title), `og:description`, `og:image` — no page-specific social tags. | Add page-specific `openGraph.title`/`description` (and `twitter`) to `/demo` and `/demo/view`. | S | ☐ |
| F-07 | Canonical | Medium | `/demo/view` <br> `src/app/demo/view/page.tsx:32-35` | `shareUrl` builds `/demo/view?doctor=...&clinic=...`; page has **no canonical**. Query variants could duplicate content if `noindex` is lifted. | Set canonical to `https://fremn.com/demo/view` (strip query string). | S | ☐ |
| F-08 | Title | High | `/blog/[slug]` <br> `src/app/(info)/blog/[slug]/page.tsx:53` | Rendered blog title = **77 chars** ("Why Indian clinics miss 1 in 4 patient calls — and what it costs them \| FREMN") (> 60 max). | Cap `generateMetadata` title at ≤60 chars. | M | ☐ |
| F-09 | Title | Medium | `/about`, `/careers`, `/team`, `/blog` | Titles = 12–15 chars ("About \| FREMN", "Careers \| FREMN", "Team \| FREMN", "Blog \| FREMN") — all < 30 min. | Expand to 30–60 chars with primary terms. | S | ☐ |
| F-10 | Description | Medium | `/team` <br> `src/app/(info)/team/page.tsx:7` | Description = `"The team behind FREMN."` = **22 chars** (< 120 min). | Expand to 120–160 chars. | S | ☐ |
| F-11 | Internal links | Medium | Site-wide <br> `src/components/custom/navbar.tsx:8-13`, `src/components/site-footer.tsx`, `src/sections/hero/page.tsx:68` | Fragment links used instead of routes: `href="/#contact"`, `"/#features"`, `"/#how-it-works"`, `"/#comparison"`, `"/#calculator"`, `"/#faq"`. | Consider dedicated routes for key sections; flagged (no change yet). | S | ☐ |
| F-12 | Structured data | Medium | All pages <br> `src/app/layout.tsx:119-330` | Four JSON-LD scripts (SoftwareApplication, Organization, ItemList, FAQPage) injected on **every page** via root layout — wrong schema context on `/demo`, `/blog/[slug]`, legal pages. FAQPage questions may not appear on the page. | Scope SoftwareApplication/FAQPage schema to home; add page-specific schema where content exists. | M | ☐ |
| F-13 | 404 page | Medium | 404 <br> `src/app/` (no `not-found.tsx`) | No `src/app/not-found.tsx`; Next.js default 404 used. Default title/description inherited (197-char desc). | Add `app/not-found.tsx` with `<h1>`, noindex, and helpful links. | M | ☐ |
| F-14 | Content (client-only) | Medium | `/` <br> `src/sections/howItWorks/ChatPhone.tsx` ("use client") | WhatsApp conversation transcript is populated via `useState`/`useEffect` only — **not in initial HTML**; won't be indexed. | Move key demo copy to server-rendered HTML, or accept it's non-indexable. | L | ☐ |
| F-15 | Trust signals | Low | `/privacy-policy` <br> `src/app/(legal)/privacy-policy/page.tsx:180` | Privacy page uses `mailto:contacts@fremn.com`; elsewhere it's `contact@fremn.com` — **inconsistent email**. | Standardize on `contact@fremn.com`. | S | ☐ |
| F-16 | hreflang alternate | Medium | `/demo`, `/demo/view` <br> `src/app/layout.tsx:26-30` | `<link rel="alternate" hreflang="en-IN" href="https://fremn.com">` appears on `/demo` — says the en-IN version of `/demo` is the **home page** (wrong). | Remove root `alternates.languages` or override per page with the correct URL. | S | ☐ |
| F-17 | Open Graph | Low | All pages <br> `src/app/layout.tsx:73` | Same `og-image.jpg` used on every page (blog posts, legal pages) — not page-specific, but acceptable. | Consider page-specific OG images for blog/legal pages (optional). | L | ☐ |

**Severity key:** Critical = blocks indexing/ranking; High = clear fixable defect with direct SEO impact; Medium = meaningful weakness; Low = minor/polish.  
**Effort:** S = small (<30 min), M = moderate, L = larger.

---

## 4. Quick Wins (under 30 minutes, high impact)

| # | Fix | Pages affected | Why high impact | Status |
|---|-----|---------------|-----------------|--------|
| Q1 | Write unique 120–160 char meta description for `/` (trim 197→≤160) | `/` | Description is the search-result snippet; currently too long. | ☐ |
| Q2 | Write unique 120–160 char meta descriptions for `/demo` and `/demo/view` | `/demo`, `/demo/view` | Currently duplicate home's 197-char description. | ☐ |
| Q3 | Add `<h1>` to `/demo` (e.g. "Build your personalized clinic demo — FREMN AI receptionist") | `/demo` | Exactly one `<h1>` per page is a core on-page signal. | ☐ |
| Q4 | Rewrite `/demo` title to 30–60 chars incl. "AI receptionist" | `/demo` | 25 chars is under minimum; title is the strongest ranking signal. | ☐ |
| Q5 | Set `alternates.canonical` on `/demo` → `https://fremn.com/demo` and on `/demo/view` → `https://fremn.com/demo/view` | `/demo`, `/demo/view` | Prevents duplicate-content/ambiguity if noindex is lifted. | ☐ |
| Q6 | Add page-specific `openGraph.title`/`description` to `/demo` and `/demo/view` | `/demo`, `/demo/view` | Both currently show the home page's OG title/description when shared. | ☐ |
| Q7 | Fix `mailto:contacts@fremn.com` → `contact@fremn.com` | `/privacy-policy` | Consistency with Organization schema and contact points. | ☐ |

---

## 5. Keyword Map

| Page | Target terms | Where they appear |
|------|-------------|-------------------|
| `/` | "AI receptionist", "dental clinic", "WhatsApp appointment booking", "reduce no-shows", "OPD clinic automation" | Title (48), H1 ("Never miss another patient call"), first paragraph ("AI receptionist that handles your calls and books directly on WhatsApp"), meta keywords, JSON-LD `knowsAbout` |
| `/demo` (noindex) | "personalized demo", "clinic demo" | H2 "Build your personalized demo" only; no H1, no primary term |
| `/demo/view` (noindex) | "personalized demo", clinic/doctor personalization | H1 "See how FREMN answers every patient for [Clinic]." |
| `/about` | "clinic operations", "AI-powered front desks" | Title, H1 ("Rebuilding the way clinics operate"), intro paragraph |
| `/careers` | "AI-powered clinic operations", "careers" | Title, H1 ("Build what clinics actually need") |
| `/team` | "team behind FREMN", founders | Title, H1 ("Built by founders who give a damn"), founder names (match Organization schema founders) |
| `/blog` | "clinic automation", "AI front desks" | Title, H1 ("Insights on clinic automation"), description |
| `/blog/[slug]` | post-specific (e.g. "missed calls", "dental practice", "no-shows") | Dynamic title, H1, excerpt, BlogPosting schema |
| `/privacy-policy` | "privacy", "personal information", "FREMN Technologies LLP" | Title, description, H1, body |
| `/terms-of-service` | "terms of service", "FREMN Technologies LLP" | Title, description, H1, body |
| `/dpdp-compliance` | "DPDP Act", "personal data", "India" | Title, description, H1, body |

**Keyword stuffing check:** None detected. Terms are used naturally.  
**Thin pages:** `/team` description is only 22 chars (F-10), but page body has ~300+ words of indexable copy. No page is under ~300 words of body copy. `/demo` is thin by design (noindexed tool).  
**Duplicated copy:** The root description (197 chars) is duplicated on `/`, `/demo`, `/demo/view`, and 404 (F-04/F-05). Otherwise each page has unique copy.  
**Footer/legal reachable:** Footer links to `/privacy-policy`, `/terms-of-service`, `/dpdp-compliance` — all exist and are indexed (verified in sitemap + rendered HTML).

---

## 6. Items I Could Not Verify

These require a live production URL, Google Search Console, or real analytics:

1. **Production rendering at `fremn.com`** — This audit was performed against `localhost:3000` (dev server). Production build (`next build && next start`) could not be fully type-checked due to a pre-existing type error in `src/app/page.tsx:23` (`AnnouncementBanner` receives `className` but the component doesn't accept it), so a production HTML diff wasn't possible. Confirm production renders identically.
2. **Google Search Console data** — indexing status, impressions, clicks, and whether `/demo`/`/demo/view` are actually deindexed in Google.
3. **Core Web Vitals** — LCP, CLS, INB; no real-user or lab data available.
4. **Search rankings / search volume** for target terms ("AI receptionist for dental clinics", etc.) — no ranking or volume data.
5. **Backlink data** — no referring-domain or link-graph data.
6. **Twitter handle `@thefremn`** existence — can't confirm without live API access.
7. **Solvia widget (`solvia-widget.vercel.app`)** performance/third-party impact — not audited.
8. **Blog posts in Supabase** — 6 posts exist in sitemap (pulled from live Supabase DB during dev); their full body HTML wasn't individually inspected for heading hierarchy/h1.

---

## 7. Working Checklist (one by one)

Copy the items below into your task tracker and check off as you fix them:

- [ ] F-04: Trim home meta description to ≤160 chars (`src/app/layout.tsx:23`)
- [ ] F-03: Add canonical to `/demo` (`src/app/demo/page.tsx`)
- [ ] F-07: Add canonical to `/demo/view` (`src/app/demo/view/page.tsx`)
- [ ] F-01: Add `<h1>` to `/demo` (`src/app/demo/page.tsx`)
- [ ] F-02: Rewrite `/demo` title to 30–60 chars (`src/app/demo/page.tsx:7`)
- [ ] F-05: Write unique descriptions for `/demo` and `/demo/view`
- [ ] F-06: Add page-specific OG/Twitter tags to `/demo` and `/demo/view`
- [ ] F-08: Cap blog post title at ≤60 chars (`src/app/(info)/blog/[slug]/page.tsx:53`)
- [ ] F-09: Expand short titles on `/about`, `/careers`, `/team`, `/blog` to 30–60 chars
- [ ] F-10: Expand `/team` description to 120–160 chars (`src/app/(info)/team/page.tsx:7`)
- [ ] F-15: Fix `contacts@fremn.com` → `contact@fremn.com` in privacy policy (`src/app/(legal)/privacy-policy/page.tsx:180`)
- [ ] F-16: Fix hreflang alternate on `/demo`, `/demo/view` (`src/app/layout.tsx:26-30`)
- [ ] F-11: Review fragment links (`/#contact`, etc.) — consider dedicated routes
- [ ] F-12: Scope root JSON-LD to home; add page-specific schema where content exists
- [ ] F-13: Add `app/not-found.tsx` with `<h1>`, noindex, helpful links
- [ ] F-14: Move key demo copy from client-only ChatPhone to server HTML (or accept non-indexable)
- [ ] F-17: Consider page-specific OG images for blog/legal pages (optional)

---

**Verification basis:** Findings F-01 through F-10, F-13, F-16 verified in rendered HTML AND code. F-11, F-12, F-14, F-15, F-17 verified in code. F-08 verified via live rendered blog post. No files changed during this audit.
