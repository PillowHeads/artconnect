<!-- BEGIN:nextjs-agent-rules -->
# ArtConnect Project Rules for AI Agents

## Architecture & Protected Directories
- Stack: Next.js 16 App Router, TypeScript, Tailwind CSS v4, Prisma v6, PostgreSQL.
- **NEVER** modify, move, rename, or delete anything inside `prisma/`, `src/lib/`, or `src/app/api/`.
- **NEVER** change `next.config.ts`, `postcss.config.mjs`, or `src/app/globals.css` unless explicitly asked.
- Keep all existing route paths (`src/app/login/page.tsx`, `src/app/register/page.tsx`, `src/app/explore/page.tsx`, `src/app/artist/[id]/page.tsx`, `src/app/checkout/[id]/page.tsx`, `src/app/orders/page.tsx`, `src/app/orders/[id]/page.tsx`, `src/app/dashboard/artist/page.tsx`, `src/app/dashboard/admin/page.tsx`).

## Data & API Integrity Rules
- When updating UI from Figma MCP, **preserve all existing `fetch('/api/...')` calls, `localStorage` auth checks (`token` and `user`), state variables, and form submit handlers**.
- **NEVER** replace dynamic API data with hardcoded mock arrays.
- Save any exported Figma images/illustrations into `public/images/` and reference them with `/images/filename.png`.
- Keep all UI text in Bahasa Indonesia matching the ArtConnect SRS.

<!-- END:nextjs-agent-rules -->
