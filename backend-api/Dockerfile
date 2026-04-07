# Base image - lightweight Node.js on Alpine Linux
FROM node:18-alpine

# Set working directory inside container
WORKDIR /app

# Copy dependency files first for caching
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all source code
COPY . .

# Port the backend listens on
EXPOSE 5001

# Start the server
CMD ["node", "src/server.js"]
