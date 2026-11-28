# ArchGuard – Engineering Standards Agent

This repo holds the team's Architecture Decision Records (ADRs) and engineering standards.
ArchGuard, a Copilot Studio agent, uses these files to answer questions, review pull requests,
and draft new ADRs.

## Structure

| Path | Purpose |
| --- | --- |
| `docs/adr/` | Architecture Decision Records (one file per decision) |
| `docs/adr/template.md` | Template for new ADRs |
| `docs/standards/` | Frontend, backend and infra standards |
| `standards.yml` | Maps code paths to their standards and ADRs |

## ADR status

- **Accepted**: binding; ArchGuard enforces it.
- **Proposed**: under discussion; not binding.
- **Superseded**: history only; see the replacing ADR.

## Changing a standard or ADR

Open a pull request. The area owner reviews it. ArchGuard never merges changes on its own.
