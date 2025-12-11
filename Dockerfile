# Stage 1: Build the application
FROM node:22-alpine AS build

WORKDIR /app

# Copy package files to leverage Docker cache
COPY package.json package-lock.json ./

# Install dependencies (clean install)
RUN npm ci

# Copy the rest of the application code
COPY . .

# Build the application
RUN npm run build

# Stage 2: Serve the application with Nginx
FROM nginx:alpine

# Copy the custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the built assets from the build stage
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 80
EXPOSE 81

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
