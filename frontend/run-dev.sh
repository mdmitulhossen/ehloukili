#!/bin/bash

# Property Rental Frontend Development Server
echo "Starting Property Rental Frontend Development Server..."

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

# Start the development server
echo "Starting development server on http://localhost:3000"
echo "Server is starting... Please wait a moment."
echo "Press Ctrl+C to stop the server"
echo "----------------------------------------"

# Run the server in the foreground
exec npx next dev
