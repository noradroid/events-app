# RemindMe — Feedback Loop (Definition of Done per Stage)

## Stage 0 — Planning Files & Repo Init
- [x] Git repo initialized
- [x] `.gitignore` created
- [x] `spec.md` written
- [x] `feedback-loop.md` written (this file)
- [x] `.claude/CLAUDE.md` created
- [x] All files committed

## Stage 1 — Project Scaffold & Auth
- [x] Vite + React project created with TypeScript
- [x] All dependencies installed (see plan.md NPM packages)
- [x] Supabase client configured with env vars
- [x] Sign up flow works (email + password)
- [x] Sign in flow works
- [x] Sign out works
- [x] Navigation shell renders (react-router-dom)
- [x] `npm run build` succeeds
- [x] `npm test` passes

## Stage 2 — Core CRUD
- [x] `events` table created in Supabase (via SQL editor)
- [x] Create event screen — title, date picker, description, recurring settings
- [x] Event list screen — sorted by nearest date
- [x] Edit event — update title, date (with optional time), description
- [x] Delete event — confirmation dialog
- [x] Clone event
- [x] Build passes
- [x] CRUD operations verified against Supabase

## Stage 3 — Countdown Display & Customization
- [x] Countdown renders correctly (days until / days since)
- [x] Per-event toggle between days_until and days_since
- [x] Color picker — persists to DB
- [x] Emoji icon picker — persists to DB
- [x] Background pattern selector — presets defined, persists to DB
- [x] Event card UI is polished (shadcn-inspired)
- [x] Build passes, customizations persist

## Stage 4 — Archive, Recurring Events & Hidden Tab
- [x] Archive/unarchive works
- [x] Archived tab displays archived events
- [x] Recurring event creation with interval config
- [x] "Show N days before" setting works
- [x] Hidden tab shows not-yet-visible recurring events
- [x] Events move from Hidden to main list at threshold
- [x] Post-event popup ("Show again? When?") works
- [x] Build passes, recurring flow end-to-end

## Stage 5 — Notifications
- [x] Browser Notification API configured
- [x] Global default reminder schedule in settings
- [x] Per-event reminder override
- [x] Notifications scheduled on create/update
- [x] Notifications cancelled on delete/archive
- [x] Build passes, notifications fire in browser

## Stage 6 — Polish & Final
- [x] System-adaptive light/dark theming
- [x] Loading, empty, and error states
- [x] Settings screen complete
- [x] Background patterns defined (8 presets)
- [x] App logo SVG created and set as favicon
- [x] Back button added to all sub-pages
- [x] Confirmation and recurrence dialogs centered on screen
- [x] Final UI polish pass
- [x] Full test suite passes
- [x] Manual QA checklist complete
- [x] `npm run build` succeeds, production bundle verified
