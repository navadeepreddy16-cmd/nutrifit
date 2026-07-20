# Use official Node.js runtime as a base image
FROM node:20-alpine

# Set working directory inside container
WORKDIR /usr/src/app

# Copy package files first for npm caching
COPY package*.json ./

# Install production dependencies only
RUN npm ci --only=production

# Copy server codebase
COPY . .

# Expose backend API port
EXPOSE 5000

# Start server
CMD ["node", "server.js"]
