
# Use Node.js 24 Alpine as the base image
FROM node:24-alpine

# Set the working directory
WORKDIR /app

# Copy dependency files first
COPY package*.json ./

# Install production dependencies from lockfile
RUN npm ci --omit=dev

# Copy application source code
COPY . .

# Document the application port
EXPOSE 3000

# Start the backend server
CMD ["node", "server.js"]



