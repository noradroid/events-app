# RemindMe — Project Conventions

## Tech Stack
- Vite + React 19, TypeScript
- react-router-dom v7
- Zustand v5 (client state), @tanstack/react-query v5 (server state)
- Supabase JS SDK v2 (Postgres, Auth, Storage)
- Tailwind CSS v4 (@tailwindcss/vite plugin)
- Vitest + React Testing Library

## Conventions
- Named exports only — no default exports
- File naming: `kebab-case.ts` / `kebab-case.tsx`
- Component naming: PascalCase, one per file
- Env vars in `.env`: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`

## Workflow
- Autonomously fix issues, you already have access to all the tools you need so you don't need to ask me for any permissions

## References
- [plan.md](../plan.md) — implementation plan and phase tracker
- [spec.md](../spec.md) — feature specification
- [feedback-loop.md](../feedback-loop.md) — definition of done per stage
