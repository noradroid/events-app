# RemindMe — Feature Specification

## Overview
A web-based countdown & deadline tracker app that lets users create, customize, and manage event countdowns with browser notifications.

## User Stories

### Authentication
- As a user, I can sign up with email and password
- As a user, I can sign in to access my events
- As a user, I can sign out

### Event Management (CRUD)
- As a user, I can create an event with a title, date, optional description, and optional recurring settings
- As a user, I can view all my events sorted by nearest date first
- As a user, I can edit an event's title, date (with optional time), and description
- As a user, I can delete an event (with confirmation dialog)
- As a user, I can clone an existing event

### Countdown Display
- As a user, I can see a countdown (days until) or count-up (days since) for each event
- As a user, I can toggle between "days until" and "days since" per event

### Customization
- As a user, I can assign a color to each event from a palette
- As a user, I can assign an emoji icon to each event
- As a user, I can assign a background pattern to each event from ~8 presets

### Archive & Recurring
- As a user, I can archive/unarchive events
- As a user, I can view archived events in a separate tab
- As a user, I can make an event recurring with an adaptive interval (days/weeks/months/years)
- As a user, I can set "show N days before" for recurring events
- As a user, recurring events appear in a "Hidden/Upcoming" tab until their show threshold, then move to the main list
- As a user, when a recurring event date passes, I get a popup asking "Show again? When?"

### Notifications
- As a user, I have a global default reminder schedule (e.g., 30, 7, 3, 1 days before)
- As a user, I can override reminder days per event
- As a user, notifications use the browser Notification API

### Settings
- As a user, I can configure default reminder days in settings
- As a user, I can manage my account (sign out)

## UI/UX

### Theme
- System-adaptive light/dark mode
- Neutral, shadcn-inspired color palette
- Modern card-based event layout

### Navigation
- Sidebar or top nav: Events | Hidden | Archived | Settings
- Client-side routing via react-router-dom

### Navigation
- Back button on all sub-pages (create, edit, settings, archived, hidden) using browser history

### Screens
1. **Sign In / Sign Up** — email + password form
2. **Events List** — main view, countdown cards sorted by nearest date
3. **Event Detail** — full countdown display with customization options
4. **Create Event** — form with title, date picker, description, color, icon, background, recurring settings
5. **Edit Event** — same as create, plus time picker toggle, delete button with centered confirmation dialog
6. **Hidden Tab** — recurring events not yet within their show threshold
7. **Archived Tab** — archived events
8. **Settings** — default reminders, color tags, account management

## Data Model
See `plan.md` Supabase Schema section for the full `events` and `user_settings` table definitions.

## Branding
- App logo: SVG bell icon with indigo gradient background and subtle clock hands, used as favicon
- App name: RemindMe

## Non-Functional Requirements
- Offline: events should be viewable from cache (React Query persistence)
- Performance: event list should render smoothly with 100+ events
- Security: Supabase RLS ensures users only see their own data
- No server-side code required — Supabase handles auth, DB, and storage
