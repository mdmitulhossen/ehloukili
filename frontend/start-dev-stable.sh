#!/bin/bash

# Property Rental Frontend Development Server - Stable Version
echo "Starting Property Rental Frontend Development Server (Stable Mode)..."

# Set Node.js memory allocation
export NODE_OPTIONS="--max-old-space-size=4096"

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

# Kill any existing Next.js processes
echo "Cleaning up any existing processes..."
pkill -f "next dev" 2>/dev/null || true
sleep 2

# Create a simple environment file if it doesn't exist
if [ ! -f ".env.local" ]; then
    echo "Creating .env.local file..."
    cat > .env.local << EOF
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8000/api

# Application Configuration
NEXT_PUBLIC_APP_NAME=Property Rental
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Feature Flags (disabled for stability)
NEXT_PUBLIC_ENABLE_MAPS=false
NEXT_PUBLIC_ENABLE_STRIPE=false
NEXT_PUBLIC_ENABLE_ANALYTICS=false
EOF
fi

# Start the development server without Turbopack for stability
echo "Starting development server on http://localhost:3000"
echo "Server will restart automatically if it crashes"
echo "Press Ctrl+C to stop the server"
echo "----------------------------------------"

# Run the server with automatic restart
while true; do
    echo "Starting Next.js development server..."
    NODE_OPTIONS="--max-old-space-size=4096" npx next dev
    
    # If we get here, the server has stopped
    echo "Server stopped. Restarting in 3 seconds..."
    sleep 3
done
