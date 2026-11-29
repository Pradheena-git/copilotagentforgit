# ADR-0005: Use Bicep Modules for All Infrastructure

Status: Proposed
Area: Infra
Date: 2026-11-29
Deciders: Infra lead, Tech lead
Source: ArchGuard chat

## Context

Resource definitions are copied inline across templates, so naming, tags and security settings drift between environments.

## Decision

All reusable resources live as modules in `infra/modules/<resource-type>/main.bicep`. Top-level templates (`infra/main.bicep`, `infra/env/*.bicep`) only call modules and pass parameters; no inline resource blocks. Every module accepts the shared `tags` parameter (ADR-0003).

## Consequences

Consistent naming, tags and security across environments and easier reuse; more files and indirection; module changes need review because they affect every environment.

## Enforcement

ArchGuard flags any resource block in a `.bicep` file outside `infra/modules/`.
