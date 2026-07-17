---
name: taste-skill
description: Use when building or reviewing UI in this project to ensure a polished, responsive, mobile-first design. Applies to any React/Next.js component, page, or layout work involving Tailwind CSS.
---

# Taste Skill: Polished, Responsive, Mobile-First UI

## Core principles

1. **Mobile-first**: Design for the smallest viewport first, then layer on `sm:`, `md:`, `lg:` breakpoints. Never build a desktop layout and bolt on mobile as an afterthought.
2. **Consistent spacing scale**: Stick to Tailwind's default spacing scale (4px increments). Avoid arbitrary pixel values. Use consistent gaps within a component family (e.g. all cards use `p-4` or `p-6`, not a mix).
3. **Typography hierarchy**: Establish a clear scale — page titles, section headers, body text, captions/meta text — and reuse the same classes across the app rather than inventing new sizes per page.
4. **Restrained color palette**: Use a small set of semantic colors (brand/primary, neutral/gray scale, and status colors) consistently. Don't introduce one-off hex values.
5. **Whitespace over borders**: Prefer spacing and subtle background contrast to separate content over heavy borders/shadows everywhere.

## Required states for every data view

Every list, table, or data-driven component must handle:
- **Loading state**: skeleton or spinner, not a blank screen.
- **Empty state**: friendly message + a clear call to action (e.g. "Add your first application").
- **Error state**: clear message with a retry action where applicable.
- **Populated state**: the actual content.

## Responsive layout rules

- Tables: on narrow viewports, convert to stacked cards or allow horizontal scroll with a visual affordance — never let a table overflow silently.
- Forms/modals: full-screen or near-full-screen on mobile, centered modal with max-width on larger screens.
- Touch targets: minimum 44x44px tappable area for buttons/icons on mobile.
- Navigation: collapse to a hamburger/menu or bottom nav on small screens if there are more than 3-4 nav items.

## Interaction & feedback

- Every async action (save, delete, status change) shows immediate feedback: disabled/loading state on the trigger, and a success/error toast or inline message on completion.
- Destructive actions (delete) require a confirmation step.
- Use optimistic UI updates where safe, but always reconcile with the real server response.

## Accessibility baseline

- All interactive elements are reachable and operable via keyboard (visible focus states, no `outline-none` without a replacement focus ring).
- Color is never the only signal for status — pair status colors with text/icons.
- Form inputs have associated `<label>` elements, not just placeholder text.
- Sufficient color contrast (aim for WCAG AA, 4.5:1 for body text).

## Review checklist before calling UI work done

- [ ] Does this look intentional at 375px width (mobile) and at 1280px+ (desktop)?
- [ ] Are loading/empty/error states implemented, not just the happy path?
- [ ] Is spacing consistent with the rest of the app?
- [ ] Do status/semantic colors match the same palette used elsewhere?
- [ ] Are all interactive elements keyboard accessible with visible focus?
