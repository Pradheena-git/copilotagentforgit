# ADR-0004: Use Redis Caching for Product and Pricing Read Endpoints

Status: Proposed
Area: Backend
Date: 2026-11-29
Deciders: Backend lead, Tech lead
Source: ArchGuard chat

## Context

Product and pricing endpoints read the same data from the database on every request, causing p95 latency above 800 ms at peak.

## Decision

Use Azure Cache for Redis as a read-through cache for product and pricing GET endpoints. All cache access goes through `api/src/cache/` (`getOrSet` helper). TTL is 10 minutes; entries are invalidated when a product or price is updated.

## Consequences

Faster reads and less DB load; adds an infra dependency and up to 10 minutes of stale data if invalidation fails; small monthly cost.

## Enforcement

ArchGuard flags any Redis client import outside `api/src/cache/`.
