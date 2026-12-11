
# Stage 1: Build React application
FROM node:22-alpine AS build

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy frontend source code
COPY . .

# Build production files
RUN npm run build


# Stage 2: Serve using Nginx
FROM nginx:alpine

# Copy production build to Nginx
COPY nginx/default.conf/etc/nginx/conf.d/default.conf

# Frontend port
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
