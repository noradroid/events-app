# Plan: RemindMe — Countdown & Deadline Tracker App

## Context
Build a web app for tracking deadlines and future events via countdowns. Uses React (Vite) with Supabase backend. The project needs a spec file, feedback loop file, and claude.md before any code is written.

## Consolidated Decisions

| Topic | Decision |
|---|---|
| Framework | React 19 with Vite |
| Backend/DB | Supabase (Postgres + Auth + Storage) |
| Auth | Email + password (Supabase Auth — bcrypt hashing, ISO 27001 compliant) |
| Notifications | Browser Notification API, global default overridable per event |
| Colors | System-adaptive (light/dark), neutral palette (shadcn-inspired) |
| Backgrounds | ~8 generic pattern presets stored in Supabase Storage |
| Recurring | Adaptive recurrence; popup after event passes; configurable "show N days before" |
| Icons | Emoji picker (Unicode, stored in DB) |
| Sorting | Nearest first (default, non-configurable) |

---

## MVP Stages

### Stage 0 — Planning Files & Repo Init (no code)
- `git init` in `remind-me/`
- Create `.gitignore` (node_modules, .env, android/, etc.)
- Create `spec.md` — full feature specification
- Create `feedback-loop.md` — per-stage definition of done
- Create `.claude/CLAUDE.md` — project conventions and references
- **Git commit**: "Stage 0: planning files and repo init"

### Stage 1 — Project Scaffold & Auth
- **⏸ Prompt user for Supabase credentials** before proceeding:
  1. Create a project at [supabase.com](https://supabase.com)
  2. Go to Project Settings → API
  3. Copy `Project URL` and `anon (public) key`
  4. Paste them into `.env` in the project root:
     ```
     VITE_SUPABASE_URL=<your project url>
     VITE_SUPABASE_ANON_KEY=<your anon key>
     ```
  5. Go to Authentication → Providers → enable Email provider
  6. Go to SQL Editor → run the schema from the "Supabase Schema" section of this plan
- Vite + React project setup (TypeScript)
- Supabase project config (env vars, client setup)
- Email+password auth (sign up, sign in, sign out)
- Navigation shell (react-router-dom)
- Feedback loop: app builds, auth flow works end-to-end

### Stage 2 — Core CRUD
- Supabase schema: `events` table (id, user_id, title, description, event_date, color, icon, background_key, countdown_format, is_archived, is_recurring, recurrence_interval, show_days_before, created_at, updated_at)
- Create event screen (title, date picker, description, recurring settings)
- Event list screen (main view, sorted by nearest date)
- Edit event (update date with optional time, title, description)
- Delete event (with confirmation)
- Clone event
- Feedback loop: build passes, CRUD operations verified against Supabase

### Stage 3 — Countdown Display & Customisation
- Countdown rendering (days until / days since toggle per event)
- Per-event color theme (pick from palette)
- Per-event icon (emoji picker — stored as Unicode in Supabase, consistent across Android devices)
- Per-event background pattern (presets from Supabase Storage)
- Event detail/card design — modern, shadcn-inspired neutral UI
- Feedback loop: build passes, visual customisation persists

### Stage 4 — Archive, Recurring Events & Hidden Tab
- Archive/unarchive events
- "Archived" tab view
- Recurring event logic:
  - After event date passes → popup: "Show again? When?" with adaptive interval (days/weeks/months/years)
  - "Show N days before" setting per event
  - Before that threshold → event lives in "Hidden/Upcoming" tab
  - After threshold → moves to main list
- "Hidden" tab for not-yet-visible recurring events
- Feedback loop: build passes, recurring flow works end-to-end

### Stage 5 — Notifications
- Browser Notification API setup (permission request + scheduled via setTimeout/service worker)
- Global default reminder schedule (settings screen: e.g., 30, 7, 3, 1 days before)
- Per-event override of reminder days
- Schedule notifications on event create/update
- Cancel notifications on event delete/archive
- Feedback loop: build passes, notifications fire correctly in browser

### Stage 6 — Polish & Final
- System-adaptive theming (light/dark)
- Loading states, empty states, error handling
- Settings screen (default reminders, color tags, account management)
- Background pattern upload to Supabase Storage (seed script for ~8 presets)
- App logo (SVG favicon — indigo bell with clock hands)
- Back button navigation on all sub-pages
- Centered confirmation/recurrence dialogs
- Final UI polish pass
- Feedback loop: full test suite passes, build passes, manual QA checklist

---

## Supabase Schema (Draft)

```sql
-- events table
create table events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  title text not null,
  description text,
  event_date timestamptz not null,
  color text default '#6366f1',
  icon text default '📅', -- emoji Unicode character
  background_key text,
  countdown_format text default 'days_until' check (countdown_format in ('days_until', 'days_since')),
  is_archived boolean default false,
  is_recurring boolean default false,
  recurrence_interval jsonb, -- e.g. {"unit": "years", "value": 1}
  show_days_before integer default 30,
  reminder_overrides integer[], -- e.g. {30, 7, 1} or null for global default
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- RLS policies
alter table events enable row level security;
create policy "Users can manage own events" on events
  for all using (auth.uid() = user_id);

-- global settings per user
create table user_settings (
  user_id uuid primary key references auth.users(id) on delete cascade,
  default_reminders integer[] default '{30, 7, 3, 1}',
  created_at timestamptz default now()
);

alter table user_settings enable row level security;
create policy "Users can manage own settings" on user_settings
  for all using (auth.uid() = user_id);
```

## Tech Stack Detail

| Layer | Tool |
|---|---|
| Framework | Vite + React 19 |
| Language | TypeScript |
| Routing | react-router-dom v7 |
| State | Zustand v5 (client) + React Query v5 (server/Supabase) |
| DB/Auth/Storage | Supabase JS SDK v2 |
| UI/Styling | Tailwind CSS v4 (@tailwindcss/vite plugin) |
| Notifications | Browser Notification API |
| Testing | Vitest + React Testing Library |

## Verification

Each stage verified by:
1. `npm run build` succeeds (tsc + vite build)
2. `npm test` — all tests pass
3. Manual check in browser
4. Previous stage tests still pass (regression)

---

## Required Tooling (pre-execution evaluation)

### Must be installed on host
| Tool | Purpose | Check command |
|---|---|---|
| Node.js 18+ | Runtime | `node --version` |
| npm | Package management | `npm --version` |

### Supabase (external)
- Supabase project must be created at supabase.com (or self-hosted)
- Requires: Project URL + anon key (stored in `.env`)
- User must provide these credentials before Stage 1 can complete

### NPM packages (installed during Stage 1)
| Package | Purpose |
|---|---|
| react + react-dom | UI framework |
| vite | Build tool |
| @supabase/supabase-js | DB/Auth/Storage client |
| react-router-dom | Routing |
| @tanstack/react-query | Server state |
| zustand | Client state |
| tailwindcss + @tailwindcss/vite | Styling |
| vitest + @testing-library/react | Testing |
| typescript | Type checking |

### Not needed
- No Docker required
- No Supabase CLI required (schema applied via dashboard or SQL editor)
