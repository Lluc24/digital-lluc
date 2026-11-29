# my-site: talk to digital-lluc

My personal website, [lluc.sh](https://lluc.sh). The main product is not a
portfolio, it is a conversation: **digital-lluc**, a first-person AI version of
me you can talk to by voice or text, built on the same Pipecat stack I work on
professionally.

```mermaid
flowchart LR
    V([Visitor]) -->|https| F[frontend/ · Next.js on Vercel]
    F -->|OAuth| A[(Google / GitHub)]
    F -->|"POST /v1/sessions<br/>(short-lived token)"| S[backend/ · FastAPI session API on Vercel]
    S -->|daily cap| U[(Upstash Redis)]
    S -->|start| PC[Pipecat Cloud]
    PC --> B[backend/ · Pipecat bot]
    V <-->|"WebRTC (Daily)<br/>voice + text"| B
    B --> D[Deepgram · STT]
    D --> C[OpenAI · LLM]
    C --> K[Cartesia · TTS]
    B -.reads.-> P[profile/ · BACKGROUND.yaml + PERSONAL.yaml]
    B -->|recording| R[(Vercel Blob + Slack)]
```

## One session, three modes

The conversation on the landing page is a single Pipecat session. The transcript
is always visible and typing is always available; the two toggles pick the rest:

| mic | voice out | you get                       |
| --- | --------- | ----------------------------- |
| off | off       | text chat                     |
| off | on        | type, read and hear replies   |
| on  | on        | full voice conversation       |

## Layout

- `frontend/`: Next.js app. Signs visitors in (Auth.js, Google and GitHub),
  asks the backend for a session, and runs the conversation in the browser.
  Also the blog (`content/blog/`) and the privacy page.
- `backend/`: one Python package, `digital_lluc`, with two entry points that
  share one domain: `api.py` (FastAPI session API with a per-user daily cap) and
  `bot.py` (the Pipecat voice bot).
- `profile/`: the YAML the bot's persona is built from.

`backend/` and `frontend/` each have an `AGENTS.md` with their rules;
`docs/CODING_RULES.md` applies everywhere.

## Local development

```bash
make setup                                    # uv sync, pnpm install, git hooks
cp backend/.env.example backend/.env          # fill the three provider API keys and AUTH_TOKEN_SECRET
cp frontend/.env.example frontend/.env.local  # same AUTH_TOKEN_SECRET; LOCAL_DEV_USER_EMAIL skips sign-in

make dev-bot   # terminal 1: the Pipecat bot on the local runner
make dev-api   # terminal 2: the session API on :8000
make dev-web   # terminal 3: the site on :3000
```

`make check` runs the lint, type and build checks; `make fix` formats. `make eval`
talks to the real bot by voice and grades its answers with OpenAI; each run
spends a little OpenAI, Deepgram and Cartesia credit.

## Deploy

- **Bot**: `deploy-bot.yml` builds `backend/Dockerfile` and deploys it to
  Pipecat Cloud on every push to `main` that touches the backend or `profile/`.
- **Session API** and **frontend**: two Vercel projects, with root directories
  `backend/` and `frontend/`. Their env vars are listed in each `.env.example`.
