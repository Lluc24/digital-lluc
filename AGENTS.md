# my-site monorepo: lluc.sh, where visitors talk to digital-lluc by voice or text.

## Layout
- `backend/` (FastAPI session API + Pipecat bot), `frontend/` (Next.js), `profile/` (persona data).
- Read the AGENTS.md of every directory you touch. Rules: docs/CODING_RULES.md; they override
  habits and existing code.

## Rules
- Validate once at the boundary into typed domain values; fail loud; no `Any`, `cast`, `as`, or
  `type: ignore` outside adapters.
- Decide an optional setting once, where it is wired (the composition root); the code it enables
  takes the non-optional value, with no `if x is None` guard or early return re-checking it.
- No inline `# noqa`: put a deliberate exception in `pyproject.toml` per-file-ignores with its
  reason. No `except Exception` except to re-raise: catch the library's own exceptions.
- Start simple: add a layer, module or abstraction only when concrete code needs it. Dependencies
  point inward only.
- No unit tests (no test files, pytest or unittest): this repo changes too fast for them.
  End-to-end tests and evals are welcome.
- Agent files: ≤ 30 lines of ≤ 100 bytes; a `#` title, then `##` Layout, Rules, Workflow only.

## Workflow
- `make check` passes before every commit.
- Never push to main: branch and PR per CONTRIBUTING.md. Never commit secrets.
- PR body: a one-line summary, What, Why; plain English, ≤ 15 lines. UI changes add before/after
  screenshots at xs, sm, md, lg and xl widths, outside the 15 lines.
- When Claude Code runs sandboxed (e.g. Claude Code on the web) and commits fully on its own, add:
  `Co-Authored-By: Lluc Santamaria Riba <lluc.santa@gmail.com>`
