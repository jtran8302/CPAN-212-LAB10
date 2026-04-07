# Stage 1: Build the Next.js application
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Set API URL at build time
ENV NEXT_PUBLIC_API_BASE_URL=https://localhost:5001/api

# Build Next.js production bundle
RUN npm run build

# Stage 2: Run with only production files
FROM node:18-alpine

WORKDIR /app

# Copy built output and dependencies from builder stage
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/next.config.ts ./

# Port the frontend listens on
EXPOSE 3000

# Start Next.js in production mode
CMD ["npm", "start"]