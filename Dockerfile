# Build stage
FROM node:20-slim AS build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all files
COPY . .

# Build the application
RUN npm run build

# Production stage
FROM nginx:stable-alpine

# Copy custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy build files from build stage into slug-specific directory
COPY --from=build /app/dist /usr/share/nginx/html/lgbtq_self_care

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
