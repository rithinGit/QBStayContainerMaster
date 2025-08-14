# Build stage
FROM node:22-alpine AS builder

WORKDIR /app
ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

COPY package*.json ./
RUN npm install --include=dev

# Copy .env.production into container
COPY .env.production ./.env

COPY . .
RUN npm run build

# Production stage here check npm#
FROM node:22-alpine

WORKDIR /app
ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

COPY package*.json ./
RUN npm install --omit=dev

COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.env ./.env

EXPOSE 4000
CMD ["npm", "start"]
