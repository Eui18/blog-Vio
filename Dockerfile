FROM node:22-alpine AS base

FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN mkdir -p /app/public
ARG NEXT_PUBLIC_SITE_NAME="Clover Journal"
ARG NEXT_PUBLIC_SITE_TAGLINE="Un jardín de ideas, código y sueños"
ARG NEXT_PUBLIC_SITE_URL="http://localhost:3001"
ARG NEXT_PUBLIC_METRICS_API_BASE_URL=""
ARG NEXT_PUBLIC_METRICS_PROJECT_ID="blog"
ARG NEXT_PUBLIC_DATA_SOURCE_MODE="api"
ENV NEXT_TELEMETRY_DISABLED=1 \
    NEXT_PUBLIC_SITE_NAME=${NEXT_PUBLIC_SITE_NAME} \
    NEXT_PUBLIC_SITE_TAGLINE=${NEXT_PUBLIC_SITE_TAGLINE} \
    NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL} \
    NEXT_PUBLIC_METRICS_API_BASE_URL=${NEXT_PUBLIC_METRICS_API_BASE_URL} \
    NEXT_PUBLIC_METRICS_PROJECT_ID=${NEXT_PUBLIC_METRICS_PROJECT_ID} \
    NEXT_PUBLIC_DATA_SOURCE_MODE=${NEXT_PUBLIC_DATA_SOURCE_MODE}
RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]
