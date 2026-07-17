---
name: nextjs-conventions
description: Use when writing or reviewing any Next.js App Router code in this project (pages, layouts, routing, data fetching, Server Actions, middleware/proxy). This project runs Next.js 16, which has breaking changes from older Next.js knowledge — always follow these conventions instead of defaulting to pre-16 patterns.
---

# Next.js 16 App Router Conventions (this project)

This project uses Next.js 16.x with the App Router. Several conventions changed from earlier versions. Follow these rules; do not fall back on Next.js 13/14 patterns from memory.

## Routing

- Use the `app/` directory exclusively (App Router). Never create `pages/` router files.
- Route files: `page.tsx` (route UI), `layout.tsx` (shared UI), `loading.tsx` (Suspense fallback), `error.tsx` (error boundary), `route.ts` (API endpoint), `not-found.tsx`.
- Dynamic segments use `[param]`, catch-all `[...param]`, optional catch-all `[[...param]]`.
- Private, non-routable folders are prefixed with `_` (e.g. `_components/`, `_lib/`). Use these to colocate feature-specific UI/logic without creating routes.
- Route groups `(group)` organize routes without affecting the URL — use for layout variants (e.g. `(auth)` vs `(dashboard)`).

## Breaking change: Proxy replaces Middleware

- Next.js 16 renames Middleware to **Proxy**. The file is `proxy.ts` at the project root (or inside `src/`), NOT `middleware.ts`.
- Export a `proxy` function (default or named export), same signature/behavior as old middleware.
- Use Proxy only for optimistic auth checks (reading a session cookie) and redirects. Never do database calls or slow I/O in Proxy.

```ts
// proxy.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  // optimistic checks only
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}
```

## Breaking change: `params` and `searchParams` are Promises

Every `page.tsx` and `layout.tsx` that receives `params` or `searchParams` must `await` them — they are typed as `Promise<...>`, not plain objects.

```tsx
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  // ...
}
```

Use the generated `PageProps<'/route/[param]'>` and `LayoutProps<'/route'>` global helper types instead of hand-writing prop types when possible — these are auto-generated and require no imports.

## Server vs Client Components

- Components are Server Components by default. Only add `'use client'` to components that need state, effects, event handlers, or browser APIs.
- Push `'use client'` as far down the tree as possible — wrap just the interactive leaf (e.g. a button, a form's client half), not entire pages.
- Never import server-only code (DB clients with secrets, `server-only`-marked modules) into a Client Component.

## Data fetching

- Fetch data directly in async Server Components (`await` a DB/ORM call or `fetch`). No need for `getServerSideProps`/`getStaticProps` — those are Pages Router only and don't exist here.
- Use `<Suspense>` boundaries around slow/uncached data-fetching components to stream content instead of blocking the whole page.
- For client-side fetching (e.g. reacting to Realtime events), use the Supabase client directly inside a `'use client'` component with `useEffect`, not a data-fetching library unless already in use.

## Mutations: Server Actions, not client-side fetch-to-API-route by default

- Prefer Server Functions (`'use server'`) for mutations, invoked via `<form action={...}>` or event handlers.
- Every Server Action must independently verify authentication/authorization — never trust that the UI already checked. Server Actions are reachable via direct POST requests.
- After a mutation, call `revalidatePath`/`revalidateTag` (or `refresh()` from `next/cache`) so the UI reflects new data, and use `redirect()` for post-mutation navigation.
- Only fall back to Route Handlers (`route.ts`) when you need a real REST endpoint (webhooks, non-form clients).

## Auth pattern with Supabase

- Use `@supabase/ssr`'s `createServerClient` in Server Components/Actions/Route Handlers (reading cookies via `next/headers`'s `cookies()`, which is async — `await cookies()`).
- Use `createBrowserClient` only in Client Components that need a live client (e.g. Realtime subscriptions).
- Do full authorization checks close to the data (in Server Actions/DAL), not just in Proxy — Proxy checks are optimistic only.

## General

- Environment variables exposed to the browser must be prefixed `NEXT_PUBLIC_`.
- Don't introduce React Router, Vite-specific env vars (`VITE_*`), or Pages Router patterns — this is a pure App Router project.
