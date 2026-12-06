# CI: GitHub Actions.

## Workflow
- Every PR runs the `make check` steps per area plus a Conventional Commit check on the title.
- `eval.yml`: PRs that touch `backend/` or `profile/` run `make eval` against the real OpenAI,
  Deepgram and Cartesia keys (Actions and Dependabot secrets), so it spends credit.
- `review.yml`: Claude Code reviews every non-draft PR against AGENTS.md as inline comments on
  real problems only, silent when clean, skipping problems an unresolved thread already covers (a
  step lists them first with `review-threads.graphql`); needs `CLAUDE_CODE_OAUTH_TOKEN` as an
  Actions secret.
- Actions pinned to a major version; Dependabot updates them and every dependency weekly.
