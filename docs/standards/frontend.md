# Frontend standards

1. Components are function components in PascalCase files: `UserCard.tsx`.
2. One component per file; co-locate its test as `UserCard.test.tsx`.
3. API calls only through `web/src/api/` client functions, never `fetch` inside components.
4. All API errors handled with `handleApiError()` (see ADR-0002).
5. Every interactive element has an accessible name (label, aria-label, or text).
