# ================================
# 1) Builder Stage
# ================================
FROM node:22-alpine AS builder

WORKDIR /app
ENV NODE_ENV=production

# Install dependencies
COPY package*.json ./
RUN npm ci --include=dev

# Copy project files (NO env files copied)
COPY . .

# Build Next.js
RUN npm run build


# ================================
# 2) Production Runner Stage
# ================================
FROM node:22-alpine AS runner

WORKDIR /app
ENV NODE_ENV=production

# Create non-root user (security)
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# Install ONLY production deps
COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts

# Copy required build output
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules

# DO NOT copy .env inside image (security)
# Env vars come only from docker-compose

# Fix file permissions for non-root user
RUN chown -R appuser:appgroup /app

USER appuser

EXPOSE 4000

CMD ["npm", "start"]
