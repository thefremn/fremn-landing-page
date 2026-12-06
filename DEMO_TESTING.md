# FREMN Personalized Demo — Test Checklist

## 1. Form validation (`/demo`)
| Test | Steps | Expected |
|------|-------|----------|
| Empty submit | Submit with both fields blank | Inline error: "Please enter both doctor name and clinic name." |
| Too long doctor | Enter 61+ chars in doctor | Error: "Doctor name must be 60 characters or fewer." |
| Too long clinic | Enter 81+ chars in clinic | Error: "Clinic name must be 80 characters or fewer." |
| Too long city | Enter 61+ chars in city | Error: "City must be 60 characters or fewer." |
| Special characters | Doctor: "O'Brien, Jr." Clinic: "City Dental & Ortho" | Accepted, no error, rendered as text (no HTML) |
| Dr. prefix added | Doctor: "Mehta" → URL param | `doctor=Dr.%20Mehta` |
| Dr. prefix skipped | Doctor: "Dr. Mehta" → URL param | `doctor=Dr.%20Mehta` (no double prefix) |
| Dr. lowercase | Doctor: "dr. mehta" → URL param | `doctor=Dr.%20mehta` (normalized) |
| Fallbacks | No params on `/demo/view` | Header shows "Dr. Your Name" / "Your Clinic" |

## 2. URL sharing
| Test | Steps | Expected |
|------|-------|----------|
| Shareable link | Submit form, copy URL | URL contains `?doctor=...&clinic=...&city=...` |
| Direct visit | Open the copied URL in a new tab | Same clinic/doctor personalized, no form re-shown |
| Phone param | Fill clinic phone, submit | URL includes `phone=...`, emergency triage shows it |

## 3. Conversation simulator (all 6 scenarios)
| Scenario | Expected behavior |
|----------|-------------------|
| Booking after missed call | AI mentions clinic + Dr., offers slots, confirms |
| Rescheduling | AI offers new slots, confirms moved appointment |
| Cancellation + waitlist | AI moves slot, offers waitlist fill, confirms new time |
| Price / insurance | AI quotes ₹600 checkup, offers coverage check |
| Emergency triage | AI routes to human, shows clinic phone |
| After-hours (2 AM Sunday) | AI says clinic closed, books next available, 24/7 note |

Simulator checks:
- Scenario buttons use `aria-pressed`; active scenario highlighted.
- Clicking a suggestion advances the chat (ai → patient → aiFollowUp).
- Chat region has `role="log"` with `aria-live="polite"`.
- Header shows the real clinic name (not "City Dental Care").
- AI messages use "Dr. [Name]".
- Restart button resets the conversation.
- Chat container keeps `data-lenis-prevent` (scrolls independently).

## 4. Controls → model → KPIs & chart
All controls live in one `useMemo` model (`lib/demo-model.ts`). Changing any control must update KPIs, chart, timeline, and staff time saved.

| Control | Check |
|---------|-------|
| Average appointment value (slider) | Revenue recovered changes; currency shown |
| Currency select (₹ / $ / £) | Symbol updates on KPIs and revenue |
| Opening hour / closing hour sliders | Timeline respects clinic hours |
| Calls per day slider | Timeline count and staff time saved change |
| Missed-call rate slider | Timeline missed count and KPIs change |
| Include after-hours toggle | After-hours entries appear/disappear |
| Show staff time saved toggle | Staff card shows/hides |
| Minutes per call slider | Staff hours saved per week changes |
| Reminder timing (off/24h/2h/both) | No-show rate after + 12-week chart change |

## 5. No-show analytics
- 4 KPI cards render: no-show before, after, appointments recovered, revenue recovered.
- 12-week line chart renders (recharts) with before/after lines.
- Chart has a text summary and `aria-describedby` pointing to it.
- Chart respects `prefers-reduced-motion` (animations off).
- Confirm/cancel simulation shows outcome (confirmed/rescheduled/ghosted) and waitlist fill when ghosted.
- High-risk patient list shows name/appointment/reason/risk, labeled "Illustrative only".

## 6. Missed-call timeline
- Vertical timeline shows simulated day entries (hour, missed, reply seconds, booked).
- Data is deterministic: same numbers on reload (seeded from clinic name).
- Avg reply under 60s; booked slots marked.
- Timeline animations disabled under `prefers-reduced-motion`.

## 7. Staff time saved
- Displays calls handled/week and hours saved/week.
- Updates when calls-per-day, missed-call-rate, or minutes-per-call changes.
- Hidden when "show staff time saved" toggle is off.

## 8. Closing CTA & footer
- "Book a call" button links to `#contact`.
- "Share this demo" button copies the current URL to clipboard.
- Footer note visible: "Demo data is illustrative. No real patient information is used or stored."

## 9. Responsiveness & motion
| Test | Expected |
|------|----------|
| Mobile layout @ 375px | Sub-nav becomes horizontally scrollable tabs; chart and controls stack; phone simulator fits |
| Desktop | Sticky sub-nav; multi-column layout |
| `prefers-reduced-motion` on | Chart/timeline animations disabled |
| Keyboard-only | Tab reaches all controls, scenario buttons, chat input, CTA; visible focus states; `aria-pressed` on scenario buttons |

## 10. Accessibility
- Every control has an associated `<Label>`.
- Scenario buttons use `aria-pressed`.
- Chat region: `role="log"`, `aria-live="polite"`.
- Chart: `aria-label` + `aria-describedby` to text summary.
- No `dangerouslySetInnerHTML` used in demo code; all content via React text nodes.

## 11. Existing usages unchanged
- Landing page `/` How It Works section still renders identically.
- Existing `ChatPhone` usages (no `clinicName`/`doctorName`/`phone`) keep defaults ("City Dental Care", "Dr. Mehta").
