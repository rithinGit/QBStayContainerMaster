# -------------------------
# Base Image (Security Hardened)
# -------------------------
FROM node:22-alpine AS base
WORKDIR /app
ENV NODE_ENV=production

# Create non-root user for security
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# -------------------------
# Install Dependencies
# -------------------------
FROM base AS deps

COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts

# -------------------------
# Build Stage (if needed)
# -------------------------
FROM base AS build

COPY --chown=appuser:appgroup . .
COPY --from=deps /app/node_modules ./node_modules

# -------------------------
# Production Runtime
# -------------------------
FROM base AS prod

# Copy only necessary runtime files
COPY --from=build /app /app

# Fix permissions (for non-root user)
RUN chown -R appuser:appgroup /app

# Switch to non-root user
USER appuser

# EXPOSE is just documentation
EXPOSE 3000

# HEALTHCHECK (optional but highly recommended)
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD wget -q http://localhost:3000/health || exit 1

# Start backend
CMD ["node", "src/app.js"]
