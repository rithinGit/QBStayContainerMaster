# ---------- Build stage ----------
FROM node:22-alpine AS builder

WORKDIR /app
ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

# Install ALL dependencies (including dev) for building
COPY package*.json ./
RUN npm install

# Copy environment file for build
COPY .env.production ./.env

# Copy all source code
COPY . .

# Build Next.js (needs devDependencies like Tailwind/PostCSS)
RUN npm run build


# ---------- Production stage ----------
FROM node:22-alpine

WORKDIR /app
ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

# Install ONLY production dependencies
COPY package*.json ./
RUN npm install --omit=dev

# Copy build artifacts and public assets from builder
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

# Copy environment file
COPY --from=builder /app/.env ./.env

# Expose port and run
EXPOSE 4000
CMD ["npm", "start"]
