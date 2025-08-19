# PropertyRental - Complete Property Rental Website

A modern, full-stack property rental platform built with Next.js 15, TypeScript, Tailwind CSS, and Laravel backend.

## 🚀 Features

### For Renters

- **Advanced Property Search** - Filter by location, price, bedrooms, property type, and more
- **Interactive Map View** - Visual property search with travel time calculations
- **Saved Searches & Alerts** - Get notified about new listings matching your criteria
- **Property Favorites** - Save and organize your favorite properties
- **Detailed Property Pages** - Comprehensive property information with photo galleries
- **Contact Forms** - Easy communication with property owners/agents

### For Property Owners/Agents

- **Property Submission** - Multi-step form for listing properties
- **Subscription Plans** - Flexible pricing tiers for different needs
- **Property Management** - Dashboard for managing listings and inquiries
- **Analytics & Insights** - Market trends and property performance data
- **Lead Management** - Track and manage potential tenants

### Platform Features

- **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- **Role-Based Access** - Different features for users, agents, and admins
- **Real-time Notifications** - Stay updated with instant alerts
- **Payment Integration** - Secure payment processing with Stripe
- **SEO Optimized** - Built for search engine visibility

## 🛠 Tech Stack

### Frontend

- **Next.js 15** - Latest version with App Router and Turbopack
- **TypeScript** - Full type safety throughout the application
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **React Hook Form** - Performant forms with validation
- **Zod** - TypeScript-first schema validation
- **Redux Toolkit** - State management with RTK Query
- **Lucide React** - Beautiful, customizable icons

### Backend (Laravel)

- **Laravel 11** - Latest stable version
- **PostgreSQL** - Robust database for production
- **JWT Authentication** - Secure token-based auth
- **Role-Based Access Control** - User, Agent, Admin roles
- **Stripe Integration** - Subscription and payment processing
- **File Upload** - Secure image and document handling

## 📦 Installation

### Prerequisites

- Node.js 18+
- PHP 8.2+
- PostgreSQL 12+
- Composer
- npm or yarn

### Frontend Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd SMT/frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment setup**

   ```bash
   cp .env.example .env.local
   ```

   Update the environment variables in `.env.local`:

   ```env
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   NEXT_PUBLIC_API_URL=http://localhost:8000/api
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_key
   ```

4. **Run the development server**

   ```bash
   # Option 1: Using npm (recommended - stable without Turbopack)
   npm run dev
   
   # Option 2: Using npm with Turbopack (faster but may be unstable)
   npm run dev:turbo
   
   # Option 3: Using the provided script
   ./run-dev.sh
   
   # Option 4: Manual with memory allocation
   NODE_OPTIONS="--max-old-space-size=4096" npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🔧 Troubleshooting

### Development Server Issues

If you encounter issues starting the development server:

1. **Memory Allocation Error (SIGBUS):**

   ```bash
   # Use the provided script with memory allocation
   ./start-dev.sh

   # Or manually set memory allocation
   NODE_OPTIONS="--max-old-space-size=4096" npm run dev
   ```

2. **Build Issues:**

   - The production build may fail due to memory constraints
   - Use the development server for local development
   - For production deployment, consider using a CI/CD pipeline with more resources

3. **TypeScript Errors:**
   ```bash
   npm run type-check
   ```

### Common Issues

- **Port 3000 already in use:** Change the port with `npm run dev -- -p 3001`
- **Node modules issues:** Delete `node_modules` and `package-lock.json`, then run `npm install`
- **Environment variables:** Ensure `.env.local` is properly configured

### Backend Setup

1. **Navigate to backend directory**

   ```bash
   cd ../backend
   ```

2. **Install PHP dependencies**

   ```bash
   composer install
   ```

3. **Environment setup**

   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Database setup**

   ```bash
   php artisan migrate
   php artisan db:seed
   ```

5. **Start the server**

   ```bash
   php artisan serve
   ```

   The API will be available at [http://localhost:8000](http://localhost:8000)

## 🏗 Project Structure

```
SMT/
├── frontend/                 # Next.js frontend application
│   ├── src/
│   │   ├── app/             # App Router pages
│   │   ├── components/      # Reusable UI components
│   │   │   ├── ui/         # Base UI components
│   │   │   ├── layout/     # Layout components
│   │   │   └── sections/   # Page sections
│   │   ├── store/          # Redux store and slices
│   │   ├── types/          # TypeScript type definitions
│   │   └── lib/            # Utility functions
│   ├── public/             # Static assets
│   └── package.json
├── backend/                 # Laravel backend API
│   ├── app/
│   │   ├── Http/Controllers/
│   │   ├── Models/
│   │   └── Services/
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   └── routes/
└── images/                  # Design reference images
```

## 🎨 Design Implementation

The application is built based on comprehensive design images including:

- **Home.png** - Main landing page with hero section
- **login.png** - User authentication page
- **Sign up.png** - User registration page
- **Property.png** - Property listing page
- **Property Details.png** - Detailed property view
- **Map.png** - Interactive map interface
- **Pricing.png** - Subscription plans page
- **Contact Us.png** - Contact and support page
- **Submit Your Property.png** - Property submission form
- **Payment.png** - Payment processing interface

## 🔧 Available Scripts

### Frontend

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

### Backend

- `php artisan serve` - Start development server
- `php artisan migrate` - Run database migrations
- `php artisan db:seed` - Seed database with sample data
- `php artisan test` - Run tests

## 🌐 API Endpoints

### Authentication

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
- `GET /api/auth/user` - Get current user

### Properties

- `GET /api/properties` - List properties with filters
- `GET /api/properties/{id}` - Get property details
- `POST /api/properties` - Create new property (agents only)
- `PUT /api/properties/{id}` - Update property
- `DELETE /api/properties/{id}` - Delete property

### Subscriptions

- `GET /api/subscriptions/plans` - Get available plans
- `POST /api/subscriptions/create` - Create subscription
- `GET /api/subscriptions/current` - Get current subscription

## 🔐 Environment Variables

### Frontend (.env.local)

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_key
```

### Backend (.env)

```env
APP_URL=http://localhost:8000
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=property_rental
DB_USERNAME=your_username
DB_PASSWORD=your_password
STRIPE_SECRET_KEY=your_stripe_secret
JWT_SECRET=your_jwt_secret
```

## 🚀 Deployment

### Frontend (Vercel)

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Backend (Laravel Forge/DigitalOcean)

1. Set up server with PHP 8.2+ and PostgreSQL
2. Configure environment variables
3. Run migrations and seeders
4. Set up SSL certificate

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, email support@propertyrental.com or create an issue in the repository.

## 🎯 Roadmap

- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] AI-powered property recommendations
- [ ] Virtual tour integration
- [ ] Multi-language support
- [ ] Advanced search filters
- [ ] Social media integration
- [ ] Tenant screening automation

---

Built with ❤️ using Next.js 15, TypeScript, and Laravel
