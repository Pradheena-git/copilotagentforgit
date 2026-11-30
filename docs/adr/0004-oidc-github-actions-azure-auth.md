# ADR-0004: Use OIDC Federated Credentials for GitHub Actions Azure Authentication

Status: Proposed
Area: Infra
Date: 2026-11-30
Deciders: Pradheena Govindarajan
Source: ArchGuard chat

## Context
GitHub Actions workflows that deploy to Azure have historically used long-lived
service principal client secrets stored as repository secrets. These secrets
must be manually rotated, can leak through logs or misconfigured workflows,
and provide no built-in expiry tied to the workflow run.

## Decision
All GitHub Actions workflows authenticate to Azure using OpenID Connect (OIDC)
federated credentials via `azure/login@v2`, instead of stored client secrets.
Each workflow's identity is scoped to a specific repository, branch/environment,
and federated credential subject claim. No Azure client secrets are stored in
GitHub repository or environment secrets.

## Consequences
Removes long-lived secrets from the repository, reducing leak risk and
eliminating manual rotation. Requires one-time setup of a federated identity
credential per app registration, and OIDC trust configuration must be kept in
sync if workflow names, branches, or environments change.

## Enforcement
ArchGuard flags any workflow under `.github/workflows/**` that references
`creds:`, `AZURE_CREDENTIALS`, or a client-secret-based login action instead
of OIDC-based `azure/login@v2`.
