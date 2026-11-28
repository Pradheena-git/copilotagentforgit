# Infra standards

1. Resource names follow `<app>-<env>-<type>`, e.g. `shop-prod-api`.
2. Every resource uses the shared `tags` parameter (see ADR-0003).
3. Infra is defined only in Bicep under `infra/`; no portal-only changes.
4. Storage accounts and databases have public network access disabled unless an ADR allows it.
5. GitHub Actions workflows pin actions to a version tag and use OIDC for Azure, never stored credentials.
