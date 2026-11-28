# ADR-0002: API errors use RFC 9457 problem details

Status: Accepted
Area: Backend (affects Frontend)
Date: 2026-11-28

## Context
Each endpoint returned errors in a different shape, so the frontend needed custom handling per call.

## Decision
All API errors return `application/problem+json` with `type`, `title`, `status`, `detail`.

## Consequences
One error handler in the frontend; breaking change for old clients.

## Enforcement
ArchGuard flags error responses not using the shared `problem()` helper. Frontend must use `handleApiError()`.
