#!/bin/bash

# Property Rental Frontend Development Server - Keep Alive Version
echo "Starting Property Rental Frontend Development Server (Keep Alive Mode)..."

# Set Node.js memory allocation
export NODE_OPTIONS="--max-old-space-size=4096"

# Function to start the server
start_server() {
    echo "Starting Next.js development server..."
    echo "Server URL: http://localhost:3000"
    echo "Press Ctrl+C to stop"
    echo "----------------------------------------"
    
    # Start the server
    npx next dev
}

# Main loop
while true; do
    echo "Starting development server..."
    start_server
    
    # If we get here, the server has stopped
    echo ""
    echo "Server stopped. Restarting in 5 seconds..."
    echo "Press Ctrl+C to exit completely"
    sleep 5
done
