# go-fullstack-boilerplate

[![Go](https://img.shields.io/badge/Go-1.27-00ADD8?logo=go&logoColor=white)](https://go.dev)
[![Gin](https://img.shields.io/badge/Gin-web%20framework-008ECF)](https://gin-gonic.com)
[![OpenAPI](https://img.shields.io/badge/OpenAPI-3.1%20(huma)-6BA539?logo=openapiinitiative&logoColor=white)](https://huma.rocks)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-GORM%20%C2%B7%20goose-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org)
[![Nuxt](https://img.shields.io/badge/Nuxt-4-00DC82?logo=nuxt&logoColor=white)](https://nuxt.com)
[![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)](https://expo.dev)
[![Turborepo](https://img.shields.io/badge/Turborepo-pnpm-EF4444?logo=turborepo&logoColor=white)](https://turbo.build)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Vibe coding ready](https://img.shields.io/badge/vibe%20coding-ready-8A2BE2)](#built-for-vibe-coding-and-ai-agents)
[![AGENTS.md](https://img.shields.io/badge/AGENTS.md-included-blue)](AGENTS.md)

**A production-ready Go full-stack boilerplate and starter kit: a Golang REST API (Gin, huma
OpenAPI 3.1, GORM, PostgreSQL, Redis), a Nuxt 4 web app with an admin dashboard, and an Expo
React Native mobile app, in one Turborepo monorepo.**

Use it to start a SaaS, a community or social app, or any product that needs web, mobile and an
admin console on one Go backend. It is ready for vibe coding with AI agents. Click **Use this template** on GitHub to get your own copy.

It ships the foundation (email / phone OTP and Google / Apple / Facebook sign-in, RBAC admin,
S3 file uploads, WebSocket realtime, push and email notifications, app config, support,
cache / pub/sub / queue / outbox) and five demo modules a fork can keep or remove: chats,
photos, safety, moderation and store subscriptions.

- Product scope, MVP vs later, and business-logic principles: [`SUMMARY.md`](SUMMARY.md)
- Business spec: [`apps/specs/specs/boilerplate/_index.md`](apps/specs/specs/boilerplate/_index.md)
- Conventions (agent entry point): [`CLAUDE.md`](CLAUDE.md); other agents: [`AGENTS.md`](AGENTS.md)
- How to work (setup, spec first, generators, gates, commits): [`docs/workflow.md`](docs/workflow.md)
- Where to find what: [`docs/codebase-summary.md`](docs/codebase-summary.md)

## Built for vibe coding and AI agents

Made to be built with Claude Code, Cursor, Codex, Copilot or any coding agent:

- [`CLAUDE.md`](CLAUDE.md) / [`AGENTS.md`](AGENTS.md): conventions, layout and rules the agent reads first
- Spec first: business rules live in the spec hub with IDs that the code cites
- Gates catch what an agent gets wrong (format, lint, types, structure, contract, i18n)
- Generators and the OpenAPI contract keep the API, web and mobile clients in sync

## Architecture

```mermaid
flowchart LR
  web["apps/web<br/>Nuxt 4 + admin"] -->|REST + WebSocket| api
  mobile["apps/mobile<br/>Expo"] -->|REST + WebSocket| api
  subgraph go["apps/api (Go)"]
    api["cmd/api<br/>Gin + huma"] --> modules["module/*<br/>auth, users, admin, files, ..."]
    worker["cmd/worker<br/>asynq jobs, cron"] --> modules
    modules --> components["component/*<br/>cache, queue, pubsub, storage, mailer, push"]
  end
  components --> pg[(PostgreSQL)]
  components --> redis[(Redis)]
  components --> s3[(S3 / MinIO)]
  components --> smtp[SMTP / SMS / push]
```

The API and the worker share the same modules. The OpenAPI 3.1 contract generated from the API
feeds the typed clients (Orval) of the web and mobile apps.

## Stack

| Layer    | Technology                                                                 |
| -------- | -------------------------------------------------------------------------- |
| API      | Go 1.27 · Gin · huma (OpenAPI 3.1) · GORM · PostgreSQL · goose              |
| Web      | Nuxt 4 (Vue 3) · shadcn-vue · Tailwind 4 · Orval: web app, legal pages, admin console |
| Mobile   | Expo SDK 58 · Expo Router · NativeWind · React Native Reusables · Orval     |
| Specs    | Markdown spec hub (React + Vite)                                            |
| Storage  | S3-compatible object storage for files (MinIO in dev)                      |
| Monorepo | Turborepo · pnpm workspaces                                                 |

## Structure

```
.
├── apps
│   ├── api          # Go REST API (port 7001)
│   ├── web          # Nuxt: home, members, chat, photos, profile, legal pages, /admin (port 3001)
│   ├── mobile       # Expo app (iOS / Android)
│   └── specs        # Spec hub, markdown-only (port 3002)
├── packages
│   ├── core                 # @repo/core: enums and constants shared by api, web, mobile
│   ├── email                # @repo/email: transactional email templates (React Email)
│   ├── eslint-config
│   ├── jest-config
│   └── typescript-config
├── docs             # architecture per app, workflow, code standards, design guidelines
├── mockups          # boilerplate-redesign.html: visual reference for web and mobile
└── scripts          # gen/ (pnpm gen), check-*.mjs, lint-spec.mjs, setup.mjs, worker-sync.sh
```

## Prerequisites

- Node.js >= 24 (see `.nvmrc`: v24.22.1)
- pnpm 10 (`packageManager` in `package.json`, 10.34.8); run `corepack enable` once so `pnpm` is that version
- Go 1.27 (`apps/api/go.mod`)
- Docker (for Postgres, Redis and Mailpit in dev; MinIO only for the offline fallback)
- For mobile: Expo Go on a device, or Xcode / Android Studio simulators

## Setup

```bash
pnpm run setup                   # `pnpm setup` is a built-in pnpm command
```

`scripts/setup.mjs` copies the `.env.example` files, starts the dev services from
`docker-compose.dev.yml`, installs dependencies, runs `pnpm generate` (core and email
builds, the mail templates for Go, `apps/api/openapi.yaml`, the web and mobile service layers),
applies the goose migrations and seeds the local database. Or step by step:

```bash
cp apps/api/.env.example apps/api/.env
docker compose -f docker-compose.dev.yml up -d
pnpm install
pnpm generate
pnpm --filter api db:migrate
pnpm --filter api seed
```

Dev services:

| Service  | Address                 | Credentials                     |
| -------- | ----------------------- | ------------------------------- |
| Postgres | `localhost:5432`        | `user` / `password`, db `go_fullstack_boilerplate` |
| Redis    | `localhost:6379`        | none                            |
| Mailpit  | SMTP `localhost:1025`, inbox `localhost:8025` | none                  |

Redis is started for the Redis drivers to come: the cache, pub/sub and queue of the API run in
memory today (`CACHE_DRIVER`, `PUBSUB_DRIVER`, `QUEUE_DRIVER`, see `docs/api-architecture.md`). Point
`apps/api/.env` at the rest: `DATABASE_URL=postgresql://user:password@localhost:5432/go_fullstack_boilerplate?sslmode=disable`.
Every API variable is documented in [`apps/api/.env.example`](apps/api/.env.example).

### Object storage (shared dev S3)

Photos, chat media, report evidence and data exports go to the
shared dev S3 / MinIO at `https://s3.<your-domain>`, bucket `<your-bucket>` (private:
everything is read through signed URLs). In `apps/api/.env`:

```bash
S3_BUCKET=<your-bucket>
S3_ACCESS_KEY_ID=<ask the team lead>        # never commit, never paste in tickets or chat
S3_SECRET_ACCESS_KEY=<ask the team lead>
S3_REGION=us-east-1
S3_ENDPOINT=https://s3.<your-domain>
S3_FORCE_PATH_STYLE=true
S3_PUBLIC_URL=https://s3.<your-domain>
S3_KEY_PREFIX=dev/<your-name>/
```

`S3_KEY_PREFIX` is prepended to every object key by the API (presigned PUT and GET,
copies, deletes) and by the demo seed, so each machine has its own folder in the shared
bucket. The database keeps the unprefixed key, so a database and its objects belong to
one prefix: keep the prefix fixed for a given local database. The server answers CORS for
any origin, so presigned uploads work from the web app on `localhost:3001` and from the
simulators without extra setup.

Offline fallback: start the local MinIO with
`docker compose -f docker-compose.dev.yml --profile local-s3 up -d` (S3 on `localhost:9000`,
console `localhost:9001`, `minioadmin` / `minioadmin`; the `minio-init` job creates the
bucket) and set `S3_ACCESS_KEY_ID=minioadmin`, `S3_SECRET_ACCESS_KEY=minioadmin`,
`S3_ENDPOINT=http://localhost:9000`, `S3_PUBLIC_URL=` and `S3_KEY_PREFIX=`. A physical
phone cannot reach `localhost:9000`, so use the shared MinIO when testing on a device.

## Development

```bash
pnpm dev                         # all apps

pnpm --filter api dev            # :7001, API docs at /docs, contract at /openapi.yaml
pnpm --filter web dev            # :3001
pnpm --filter mobile dev         # Expo dev server
pnpm --filter @repo/specs dev    # :3002 spec hub
```

## Checks

No `build` and no tests in feature work (tests only in test tickets). Before a commit:

```bash
pnpm format && pnpm format:check
pnpm check:go                    # the gates of the Go API (format, lint, typecheck, structure, contract, enums, user-data, migrations)
pnpm --filter web check-types
pnpm --filter mobile typecheck
pnpm typecheck:all               # all typechecks plus the lockfile, generated code, i18n, API-client, deps, errors and Go gates
pnpm lint:names                  # kebab-case file and folder names
```

Which other gate a change needs (i18n, spec, docs, generators): [`docs/workflow.md`](docs/workflow.md).

## Deploy

`docker-compose.full-dev-deploy.yaml` with `.env.deploy.example` runs the API image built from
`apps/api/Dockerfile` (a `migrate` service applies the goose migrations first) with Postgres and
Redis (e.g. as a Portainer stack). The production hosting decision belongs to the launch milestone.

## License

[MIT](LICENSE) © 2026 Dong Nguyen (Nolan)
