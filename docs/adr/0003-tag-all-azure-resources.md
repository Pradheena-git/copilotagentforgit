# ADR-0003: Tag all Azure resources with owner, env and costCenter

Status: Accepted
Area: Infra
Date: 2026-11-28

## Context
Untagged resources made cost tracking and cleanup impossible.

## Decision
Every Bicep resource includes tags `owner`, `env`, `costCenter`, using the shared `tags` parameter.

## Consequences
Clear cost reports; slightly more boilerplate.

## Enforcement
ArchGuard flags Bicep resources without the `tags` property.
