# Backend standards

1. REST routes are plural nouns, kebab-case: `/api/v1/user-profiles`.
2. Breaking API changes require a new version path (`/v2/`).
3. DB access only via repositories (see ADR-0001).
4. Errors use problem details via `problem()` helper (see ADR-0002).
5. No secrets in code or config files; read from environment or Key Vault.
