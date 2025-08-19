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

# Start the development server without Turbopack for stability
echo "Starting development server on http://localhost:3000 (without Turbopack for stability)"
echo "Press Ctrl+C to stop the server"
echo "----------------------------------------"

# Run without Turbopack to avoid memory issues
npx next dev
