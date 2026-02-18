# Stage 1: Build the static frontend
FROM node:20-slim AS builder

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install

COPY . .
RUN npm run build

# Stage 2: Production image — only Express server + built files
FROM node:20-slim

WORKDIR /app

# Copy package files and install production dependencies only
COPY package.json package-lock.json* ./
RUN npm install --omit=dev

# Copy the Express server
COPY server.js ./

# Copy built static files from builder stage
COPY --from=builder /app/dist ./dist

EXPOSE 3001

CMD ["node", "server.js"]
