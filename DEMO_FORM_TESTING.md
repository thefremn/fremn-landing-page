# FREMN Personalized Demo Form — Test Checklist

## Install confirmation
- `npx shadcn@latest add @hairline/steps-form` succeeded (4 files created: `number-roll.tsx`, `text-morph.tsx`, `status-button.tsx`, `steps-form.tsx`).
- `lucide-react` confirmed present (`^1.11.0` in `package.json`).
- React 19 + Tailwind v4 + shadcn theme variables (verified via `globals.css` and `components.json`).

## Files created
- `src/components/demo/fill-blank.tsx` — inline blank input (~90 lines).
- `src/components/demo/demo-form.tsx` — StepsForm wrapper (~130 lines).
- `src/app/demo/page.tsx` — centered card with heading + intro + `<DemoForm />`.
- `src/app/demo/view/page.tsx` — placeholder reading `searchParams`, confirms values received.

## Functional tests

| # | Test | Steps | Expected |
|---|------|-------|----------|
| 1 | Empty doctor blocks step 1 | On step 1, leave doctor blank, press Enter/Continue | Stay on step 1; role="alert" shows "Enter your name so we can personalize the demo." |
| 2 | Whitespace-only is empty | Step 1: type spaces only, press Enter | Stay on step 1; same message shown |
| 3 | Clinic step blocks when empty | Fill doctor, go to step 2, leave clinic blank, press Enter | Stay on step 2; alert shows "Enter your clinic name." |
| 4 | Optional city can be skipped | Fill doctor + clinic, go to step 3, leave city blank, press Enter | Advance to step 4 |
| 5 | Optional phone can be skipped | Fill doctor + clinic, go to step 4, leave phone blank, press Enter | Submit; navigate to `/demo/view` without phone param |
| 6 | Invalid phone shows message | Step 4: type `abc123` (letters) or `123` (too short), press Enter | Stay on step 4; alert shows "That doesn't look like a phone number." |
| 7 | Valid phone formats pass | Step 4: type `+91 98765 43210`, `+1-555-000-1234`, `9876543210` | Advance/submit for each |
| 8 | Enter moves forward | Step 1: type doctor, press Enter | Focus lands on step 2 blank |
| 9 | Focus lands on each blank | Steps 1→4 | Each newly visible step focuses its first `[data-autofocus]` field |
| 10 | Back works steps 2→4 | On steps 2–4, click Back | Return to previous step; back hidden on step 1 |
| 11 | Back hidden on step 1 | Step 1 | Back button not present / `aria-hidden` |
| 12 | Submit navigates to /demo/view | Fill all (incl. optional), submit | URL: `/demo/view?doctor=...&clinic=...&city=...&phone=...` |
| 13 | Submit skips empty optionals | Fill doctor + clinic only, submit | URL contains only doctor + clinic params |
| 14 | Trimmed values in query string | Type `  Dr. Mehta  ` with surrounding spaces | URL value is `Dr. Mehta` (trimmed) |
| 15 | maxLength caps input | Doctor field maxLength 60; clinic 80; city 60; phone 20 | Cannot type beyond each cap |
| 16 | Keyboard-only: tab → type → Enter | From first blank, tab through all blanks, type, Enter each step | Reach submit and navigate without mouse |
| 17 | Reduced motion on | OS prefers-reduced-motion: reduce | Steps swap with no animation |
| 18 | Mobile at 375px | View at 375px width | Sentences wrap; blanks stay usable and focusable |

## Accessibility tests
- Each blank has a screen-reader label via its `label` prop / `aria-label`.
- Step titles name the question ("Who is the doctor?", etc.).
- Errors announced by steps form's `role="alert"` (no duplicate announcement).
- `aria-invalid` set on error; no `dangerouslySetInnerHTML` anywhere.
- Visible focus style: underline thickens and turns blue on focus-visible (outline not removed without replacement).

## Styling checks
- Primary blue `#2563eb` text + border; red border `#e5e7eb`→red on error.
- Page background white; card centered; max width ~720px.
- Sentence text `font-sans text-2xl leading-[2.4] md:text-3xl text-[#111827]`.
- Landing page sections unchanged.
