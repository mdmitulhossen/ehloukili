#!/bin/bash

# Property Rental Website Setup Script
# This script sets up both the Next.js frontend and Laravel backend

set -e

echo "🏠 Property Rental Website Setup"
echo "=================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if required tools are installed
check_requirements() {
    print_status "Checking system requirements..."
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 20+ first."
        exit 1
    fi
    
    NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -lt 20 ]; then
        print_error "Node.js version 20+ is required. Current version: $(node -v)"
        exit 1
    fi
    
    # Check npm
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed."
        exit 1
    fi
    
    # Check PHP
    if ! command -v php &> /dev/null; then
        print_error "PHP is not installed. Please install PHP 8.2+ first."
        exit 1
    fi
    
    PHP_VERSION=$(php -r "echo PHP_MAJOR_VERSION;")
    if [ "$PHP_VERSION" -lt 8 ]; then
        print_error "PHP 8.2+ is required. Current version: $(php -v | head -n1)"
        exit 1
    fi
    
    # Check Composer
    if ! command -v composer &> /dev/null; then
        print_error "Composer is not installed. Please install Composer first."
        exit 1
    fi
    
    # Check PostgreSQL
    if ! command -v psql &> /dev/null; then
        print_warning "PostgreSQL is not installed. You'll need to install it manually."
    fi
    
    print_success "System requirements check completed"
}

# Setup Frontend
setup_frontend() {
    print_status "Setting up Next.js frontend..."
    
    cd frontend
    
    # Install dependencies
    print_status "Installing npm dependencies..."
    npm install
    
    # Create environment file
    if [ ! -f .env.local ]; then
        print_status "Creating .env.local file..."
        cp env.example .env.local
        print_warning "Please update .env.local with your configuration"
    fi
    
    print_success "Frontend setup completed"
    cd ..
}

# Setup Backend
setup_backend() {
    print_status "Setting up Laravel backend..."
    
    cd backend
    
    # Install dependencies
    print_status "Installing Composer dependencies..."
    composer install --no-dev --optimize-autoloader
    
    # Create environment file
    if [ ! -f .env ]; then
        print_status "Creating .env file..."
        cp env.example .env
        print_warning "Please update .env with your database and API configuration"
    fi
    
    # Generate application key
    print_status "Generating Laravel application key..."
    php artisan key:generate
    
    # Generate JWT secret
    print_status "Generating JWT secret..."
    php artisan jwt:secret
    
    # Create storage link
    print_status "Creating storage link..."
    php artisan storage:link
    
    # Run migrations
    print_status "Running database migrations..."
    php artisan migrate --force
    
    # Seed database
    print_status "Seeding database..."
    php artisan db:seed --force
    
    # Clear and cache config
    print_status "Optimizing Laravel..."
    php artisan config:cache
    php artisan route:cache
    php artisan view:cache
    
    print_success "Backend setup completed"
    cd ..
}

# Create database
create_database() {
    print_status "Setting up PostgreSQL database..."
    
    # Check if PostgreSQL is running
    if ! pg_isready; then
        print_error "PostgreSQL is not running. Please start PostgreSQL first."
        exit 1
    fi
    
    # Create database
    print_status "Creating database..."
    createdb property_rental 2>/dev/null || print_warning "Database 'property_rental' already exists or could not be created"
    
    print_success "Database setup completed"
}

# Setup development environment
setup_dev() {
    print_status "Setting up development environment..."
    
    cd backend
    
    # Install dev dependencies
    print_status "Installing development dependencies..."
    composer install
    
    # Clear caches for development
    php artisan config:clear
    php artisan route:clear
    php artisan view:clear
    
    cd ..
    
    print_success "Development environment setup completed"
}

# Start development servers
start_dev_servers() {
    print_status "Starting development servers..."
    
    # Start backend server in background
    cd backend
    php artisan serve --host=0.0.0.0 --port=8000 &
    BACKEND_PID=$!
    cd ..
    
    # Start frontend server in background
    cd frontend
    npm run dev &
    FRONTEND_PID=$!
    cd ..
    
    print_success "Development servers started"
    print_status "Backend: http://localhost:8000"
    print_status "Frontend: http://localhost:3000"
    print_status "API Documentation: http://localhost:8000/api/documentation"
    
    # Wait for user to stop servers
    echo ""
    print_warning "Press Ctrl+C to stop the development servers"
    
    # Trap to cleanup background processes
    trap 'kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit' INT
    
    wait
}

# Main setup function
main() {
    case "${1:-setup}" in
        "setup")
            check_requirements
            create_database
            setup_backend
            setup_frontend
            print_success "Setup completed successfully!"
            print_status "Next steps:"
            print_status "1. Update .env files with your configuration"
            print_status "2. Run './setup.sh dev' to setup development environment"
            print_status "3. Run './setup.sh start' to start development servers"
            ;;
        "dev")
            setup_dev
            print_success "Development environment setup completed!"
            ;;
        "start")
            start_dev_servers
            ;;
        "backend")
            setup_backend
            ;;
        "frontend")
            setup_frontend
            ;;
        "database")
            create_database
            ;;
        "help")
            echo "Usage: $0 [command]"
            echo ""
            echo "Commands:"
            echo "  setup     - Complete setup (default)"
            echo "  dev       - Setup development environment"
            echo "  start     - Start development servers"
            echo "  backend   - Setup only backend"
            echo "  frontend  - Setup only frontend"
            echo "  database  - Setup only database"
            echo "  help      - Show this help message"
            ;;
        *)
            print_error "Unknown command: $1"
            echo "Run '$0 help' for usage information"
            exit 1
            ;;
    esac
}

# Run main function
main "$@"
