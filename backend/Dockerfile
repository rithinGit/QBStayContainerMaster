# Production backend image
FROM node:22-alpine

WORKDIR /app

ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

# Install only production dependencies
COPY package*.json ./
RUN npm install --production

# Copy .env.production into container
COPY .env.production ./.env

# Copy backend code
COPY . .

EXPOSE 3000

# Run the app
CMD ["node", "src/app.js"]
