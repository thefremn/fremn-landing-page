# FREMN Personalized Demo View — Test Checklist

## Files created
- `src/lib/demo-fake-data.ts` — seeded PRNG generator + `DemoSnapshot` type (~231 lines)
- `src/app/demo/view/page.tsx` — Server Component with sanitization + layout (~84 lines)
- `src/components/demo/view/` —
  - `DemoPanels.tsx` (~120 lines) — two-column layout, state, snapshot
  - `KpiGrid.tsx` (~116 lines) — KPI cards with tooltips
  - `CallLogCard.tsx` (~132 lines) — call log table in ScrollArea
  - `AppointmentsCard.tsx` (~85 lines) — today's appointments list
  - `ReminderTabs.tsx` (~72 lines) — 24h / 2h / Both tabs
  - `WeeklyActivityChart.tsx` (~91 lines) — recharts bar chart
  - `DemoClosingCta.tsx` (~85 lines) — Book a call / Share this demo
- `src/app/demo/page.tsx` — unchanged (demo form, separate task)
- No changes to landing page sections, ChatPhone defaults, or chatScripts.

## Install
- No new dependencies required. `recharts` (^3.8.0) already in `package.json` and used for the weekly activity chart.
- `lucide-react` confirmed present.
- ChatPhone already exposes `clinicName`, `doctorName`, `phone` props (defaults preserve existing usage).

## Data determinism tests
| # | Test | Steps | Expected |
|---|------|-------|----------|
| 1 | Same link = identical numbers | Open `/demo/view?doctor=...&clinic=...` twice / reload | All KPI numbers, call log rows, appointment statuses, and chart bars identical |
| 2 | Different clinic = different numbers | Change clinic name in URL | Numbers change (seeded from clinic + doctor) |
| 3 | No Math.random / Date.now | Inspect `lib/demo-fake-data.ts` | Only mulberry32 PRNG + hashString used for data |

## Sanitization & fallbacks
| # | Test | URL params | Expected header |
|---|------|------------|-----------------|
| 4 | Empty doctor | none | "Dr. Your Name" |
| 5 | Empty clinic | none | "Your Clinic" |
| 6 | Doctor already "Dr." | `doctor=Dr. Mehta` | "Dr. Mehta" (no double prefix) |
| 7 | Doctor lowercase "dr." | `doctor=dr. mehta` | "Dr. mehta" (prefix added) |
| 8 | Long input capped | `doctor=` + 100 chars | Header shows only first 60 chars |
| 9 | Long clinic capped | `clinic=` + 100 chars | Header shows only first 80 chars |
| 10 | City shown | `city=Kolkata` | Muted line "Based in Kolkata." |
| 11 | No city | none | No "Based in" line |

## Reminder timing tab
| # | Test | Steps | Expected |
|---|------|-------|----------|
| 12 | Switch tab | Click "24 hrs before" → "2 hrs before" → "Both" | KPI "Patients confirmed / Reminders sent" changes; appointment list statuses update; numbers labelled illustrative |
| 13 | One awaiting reply | Any tab | At least one appointment shows "Awaiting reply" badge |

## WhatsApp phone + scenarios
| # | Test | Steps | Expected |
|---|------|-------|----------|
| 14 | Header uses clinic | any URL | WhatsApp header shows the real clinic name |
| 15 | AI uses Dr. name | any scenario | AI messages include "Dr. [doctor]" |
| 16 | Scenario selector | Click each of 6 scenario buttons | Chat changes to that scenario; `aria-pressed` reflects active |
| 17 | Chat scrolls independently | Scroll inside the phone chat | Page does not scroll; `data-lenis-prevent` present on chat container |
| 18 | Emergency shows phone | Select "Emergency triage" scenario | AI message includes the clinic phone number |

## Dashboard content (only FREMN features)
| # | Test | Expected |
|---|------|----------|
| 19 | KPI cards | Missed calls answered today ("replied on WhatsApp in under 60 sec."), Average reply time, Appointments booked this week, Reminders sent + patients confirmed ("X of Y"), Cancelled slots refilled from waitlist |
| 20 | No out-of-scope metrics | No revenue forecasts, payments, invoices, inventory, staff scheduling, patient records, insurance claims, AI accuracy scores, or live calls |
| 21 | Call log table | 8–12 rows; columns time/caller/status/outcome; `aria-label="Call log for today"`; Badge colors: neutral=missed, green=booked, amber=routed, blue=info |
| 22 | Appointments list | 5–7 slots; time/initials/status badge; one "Awaiting reply" row |
| 23 | Weekly chart | One stacked bar per day Mon–Sat (missed answered vs routed to staff); text summary below with `aria-describedby` |
| 24 | Footer note | "Illustrative demo data. No real patient information is used or stored." |

## Accessibility
| # | Test | Expected |
|---|------|----------|
| 25 | Every card has a heading | All panels have a visible heading |
| 26 | Table caption | Call log has a caption |
| 27 | Badge text | Badges carry text, not just color |
| 28 | Chart summary | Weekly chart has summary text linked via aria-describedby |
| 29 | Chat region | `role="log"` and `aria-live="polite"` (from ChatPhone) |
| 30 | Scenario buttons | `aria-pressed` on each scenario button |
| 31 | Keyboard-only | Tab reaches scenario buttons, reminder tabs, table rows, CTA buttons; visible focus states |

## Layout & responsiveness
| # | Test | Viewport | Expected |
|---|------|----------|----------|
| 32 | Two columns | Desktop ≥1024px | Phone left (~360px), dashboard right filling rest |
| 33 | Stacked | Mobile 375px | Phone first, dashboard below; no horizontal page scroll |
| 34 | Table scrolls | Mobile 375px | Call log table scrolls horizontally inside its card |
| 35 | KPI grid | Tablet | 2 columns; mobile 1 column |
| 36 | Page container | All | `max-w-6xl` matching landing page |

## Motion
| # | Test | Expected |
|---|------|----------|
| 37 | Reduced motion on | OS prefers-reduced-motion: reduce → no bar animation / number roll |

## Closing CTA
| # | Test | Steps | Expected |
|---|------|-------|----------|
| 38 | Book a call | Click button | Navigates to `#contact` |
| 39 | Share copies URL | Click "Share this demo" | URL copied to clipboard; shows "Copied!" |
| 40 | Share fallback | Clipboard blocked | Shows "Copy this link:" + selectable input with the URL |

## Build
- `tsc --noEmit` clean (strict, no `any`)
- `next build` succeeds; `/demo` and `/demo/view` prerender
