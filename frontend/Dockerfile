# frontend/Dockerfile

# Use Node.js image
FROM node:20-alpine

# Set working directory
WORKDIR /usr/src/app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Expose frontend dev port
EXPOSE 5173

# Start frontend in dev mode
CMD ["npm", "run", "dev", "--", "--host"]
