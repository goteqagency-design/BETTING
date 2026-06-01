# replit.md

## Overview

PointzWin is a premium sports betting picks subscription platform. Users can subscribe to different tiers (Basic, Pro, VIP) to receive daily expert sports betting predictions. The platform features a marketing website with pricing pages, user authentication, Stripe payment integration, and a member dashboard for accessing picks.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Static HTML/CSS pages** - The frontend consists of vanilla HTML files (`index.html`, `pricing.html`, `success.html`, `privacy.html`) styled with custom CSS (`style.css`)
- **Tailwind CSS** - Used via CDN on some pages (pricing.html) for utility-first styling
- **Minimal JavaScript** - Simple vanilla JS (`script.js`) handles mobile menu toggling
- **No frontend framework** - Pure HTML/CSS/JS approach for simplicity and performance

### Backend Architecture
- **Express.js server** - Node.js backend (`server/index.js`) serving both static files and API endpoints
- **RESTful API design** - Endpoints for authentication, Stripe checkout, subscription management
- **JWT authentication** - Token-based auth with cookie storage (`server/auth.js`)
- **Role-based access control** - Users have roles (basic, pro, vip) that determine content access

### Data Storage
- **PostgreSQL database** - Primary data store using `pg` package for connection pooling
- **Stripe as source of truth** - Product/price data synced from Stripe using `stripe-replit-sync`
- **User storage** - Custom users table with password hashing via bcrypt

### Authentication Flow
1. User purchases subscription via Stripe Checkout
2. Webhook confirms payment and creates/updates user record
3. User sets password after purchase
4. JWT token issued for subsequent authenticated requests
5. Role determined from Stripe subscription tier

### Subscription Tiers
| Tier | Description |
|------|-------------|
| Basic | 2-6 picks/day, main markets, confidence ratings |
| Pro | Enhanced picks, priority access |
| VIP | Full access, all features |

## External Dependencies

### Stripe Integration
- **Stripe Checkout** - Handles subscription payments
- **Stripe Webhooks** - Receives payment events via `stripe-replit-sync`
- **Stripe Products/Prices** - Subscription tiers defined in Stripe (seeded via `seed-products.js`)
- **Replit Connectors** - Uses Replit's Stripe connector for credential management

### Database
- **PostgreSQL** - Connected via `DATABASE_URL` environment variable
- **Stripe sync tables** - Products and prices synced to `stripe.products` and `stripe.prices` schemas

### Required Environment Variables
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret for signing authentication tokens
- `REPLIT_CONNECTORS_HOSTNAME` - For Stripe credential retrieval
- `REPL_IDENTITY` or `WEB_REPL_RENEWAL` - Replit authentication tokens

### NPM Packages
- `express` - Web server framework
- `stripe` - Stripe API client
- `stripe-replit-sync` - Stripe data synchronization
- `pg` - PostgreSQL client
- `bcrypt` - Password hashing
- `jsonwebtoken` - JWT authentication
- `cookie-parser` - Cookie handling
- `dotenv` - Environment variable loading