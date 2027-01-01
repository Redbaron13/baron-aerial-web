FROM node:22-alpine AS build

WORKDIR /app

ARG VITE_AUTH_ENABLED=false
ENV VITE_AUTH_ENABLED=$VITE_AUTH_ENABLED

COPY package.json package-lock.json ./
RUN npm ci --legacy-peer-deps || npm install --legacy-peer-deps

COPY . .
ARG BUILD_SHA=
ENV BUILD_SHA=$BUILD_SHA
RUN npm run build:docker

# Explicit administrative jobs; never run migrations while building previews.
FROM node:22-alpine AS operations
WORKDIR /app
RUN npm init -y && npm install --omit=dev pg@8.16.3
COPY scripts/migrate.mjs scripts/migration-plan.mjs scripts/deliver-mission-briefs.mjs scripts/mission-brief-outbox.mjs scripts/staging-policy.mjs ./scripts/
COPY migrations ./migrations
CMD ["node", "scripts/deliver-mission-briefs.mjs"]

FROM node:22-alpine AS runtime

WORKDIR /app
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000

COPY --from=build /app/.output ./.output

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/').then((response) => process.exit(response.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", ".output/server/index.mjs"]
