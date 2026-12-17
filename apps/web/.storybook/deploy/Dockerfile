# Storybook for apps/web, served as static files by Caddy behind basic auth.
# Build context is the repo root (pnpm workspace). On Railway, set the service's
# Dockerfile path to apps/web/.storybook/deploy/Dockerfile.

FROM node:22-alpine AS build
RUN corepack enable
WORKDIR /repo
COPY . .
# web plus its workspace deps (tokens) only — skips admin, presentations, media-center.
RUN pnpm install --frozen-lockfile --filter "web..."
RUN pnpm --filter tokens build && pnpm --filter web build-storybook

FROM caddy:2-alpine
COPY apps/web/.storybook/deploy/Caddyfile /etc/caddy/Caddyfile
COPY --from=build /repo/apps/web/storybook-static /srv
