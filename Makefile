.PHONY: setup check check-no-tests check-agent-files check-workflows check-no-escape-hatches check-backend check-frontend fix eval dev-api dev-bot dev-web repo-bootstrap

setup:
	uv sync --all-packages --all-extras --group eval
	cd frontend && pnpm install
	git config core.hooksPath .githooks

check: check-no-tests check-agent-files check-workflows check-no-escape-hatches check-backend check-frontend

check-no-tests:
	! git ls-files | grep -vE '(^|/)e2e/' | grep -E '(\.(test|spec)\.[cm]?[jt]sx?$$|(^|/)__tests__/|(^|/)(test_[^/]*|[^/]*_test|conftest)\.py$$)'
	! git grep -lE '"(vitest|jest|mocha|ava|@testing-library/[a-z-]+)"' -- '*package.json'
	! git grep -lE '"(pytest|unittest|hypothesis)' -- '*pyproject.toml'

check-agent-files:
	git ls-files -z '*AGENTS.md' '*CLAUDE.md' | LC_ALL=C xargs -0 awk -f .github/agent-files.awk

check-workflows:
	uv run actionlint

check-no-escape-hatches:
	! git grep -nE '@ts-(expect-error|nocheck)|biome-ignore' -- '*.ts' '*.tsx'

check-backend:
	uv run ruff format --check
	uv run ruff check
	uv run mypy backend/src backend/evals
	uv run lint-imports

check-frontend:
	cd frontend && pnpm check
	cd frontend && pnpm build

fix:
	uv run ruff format
	uv run ruff check --fix
	cd frontend && pnpm fix

eval:
	PYTHONPATH=backend/evals SLACK_ACTIVITY_WEBHOOK_URL= SENTRY_DSN= uv run --group eval --env-file backend/.env pipecat eval suite backend/evals/manifest.yaml

dev-api:
	uv run --env-file backend/.env uvicorn digital_lluc.api:app --reload --port 8000

dev-bot:
	uv run --env-file backend/.env python -m digital_lluc.bot -t webrtc

dev-web:
	cd frontend && pnpm dev

# One-time, by a repo admin with gh authenticated: squash-only merges, auto-delete branches, the main ruleset.
# Re-running updates the ruleset in place.
repo-bootstrap:
	gh api -X PATCH repos/Lluc24/digital-lluc -F allow_squash_merge=true -F allow_merge_commit=false -F allow_rebase_merge=false -F delete_branch_on_merge=true -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=PR_BODY
	ruleset_id=$$(gh api repos/Lluc24/digital-lluc/rulesets --jq '.[] | select(.name == "main") | .id'); \
	if [ -n "$$ruleset_id" ]; then \
		gh api -X PUT repos/Lluc24/digital-lluc/rulesets/$$ruleset_id --input .github/rulesets/main.json; \
	else \
		gh api -X POST repos/Lluc24/digital-lluc/rulesets --input .github/rulesets/main.json; \
	fi
