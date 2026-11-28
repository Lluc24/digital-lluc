# CI: GitHub Actions.
- Every PR runs the `make check` steps per area plus a Conventional Commit check on the title.
- `review.yml`: Claude Code reviews every non-draft PR (Dependabot's too) against AGENTS.md as inline comments; needs `CLAUDE_CODE_OAUTH_TOKEN` in both Actions and Dependabot secrets.
- Actions pinned to a major version; Dependabot updates them and every dependency weekly.
