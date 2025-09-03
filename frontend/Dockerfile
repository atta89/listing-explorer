# Use Bun official image
FROM oven/bun:1 AS base

# Set working directory
WORKDIR /app

# Copy package manifests
COPY bun.lock package.json ./

# Install dependencies
RUN bun install --frozen-lockfile

# Copy the rest of the app
COPY . .

# Build Next.js app
RUN bun run build

# Use a lighter runtime image
FROM oven/bun:1-slim AS runner
WORKDIR /app

# Set NODE_ENV to production
ENV NODE_ENV=production

# Copy only necessary files from builder
COPY --from=base /app/package.json ./package.json
COPY --from=base /app/next.config.ts ./next.config.ts
COPY --from=base /app/public ./public
COPY --from=base /app/.next ./.next
COPY --from=base /app/node_modules ./node_modules

# Expose Next.js default port
EXPOSE 3000

# Start Next.js
CMD ["bun", "run", "start"]
