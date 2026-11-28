# ADR-0001: Use repository pattern for data access

Status: Accepted
Area: Backend
Date: 2026-11-28

## Context
Data access code was spread across controllers, making testing and DB changes hard.

## Decision
All database access goes through repository classes in `api/src/repositories/`. Controllers and services never call the DB client directly.

## Consequences
Easier testing and DB swaps; one extra layer per entity.

## Enforcement
StandardKeeper flags any DB client import outside `api/src/repositories/`.
