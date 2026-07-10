# KEYCRAFT — Full-Stack E-Commerce Platform

KEYCRAFT is a full-stack e-commerce store for premium mechanical keyboards and artisan keycaps, built to demonstrate production-grade patterns on both the frontend and backend.

**Live demo:** _add your deployed URL here_
**Stack:** Next.js 14 (App Router) · Tailwind CSS · Node.js · Express · MongoDB · JWT Auth · Stripe

---

## ✨ Features

**Storefront**
- Product catalog with search, category filters, price sorting, and pagination
- Product detail pages with image gallery, stock status, and customer reviews
- Persistent cart (localStorage + context) with quantity controls
- Stripe Checkout integration for real payments (test mode by default)
- Order history and order tracking for logged-in users

**Auth & Accounts**
- JWT-based registration/login with hashed passwords (bcrypt)
- Protected routes on both frontend (route guards) and backend (middleware)
- Role-based access control (`user` / `admin`)

**Admin Dashboard**
- Product CRUD with image upload
- Category management
- Order management with status updates
- Basic sales overview

**Engineering**
- RESTful API with proper status codes, centralized error handling, and input validation
- MongoDB with Mongoose schemas, indexes, and referential relationships
- Security: Helmet, CORS allow-list, rate limiting, NoSQL-injection sanitization
- Environment-based config (`.env`), no secrets committed
- Seed script to populate demo data
- Dockerized MongoDB for local dev

---

## 🗂 Project Structure

```
keycraft/
├── backend/                 # Express API
│   ├── config/               # DB connection
│   ├── controllers/          # Route handlers / business logic
│   ├── middleware/           # Auth, admin, error handling, validation
│   ├── models/                # Mongoose schemas
│   ├── routes/                # Express routers
│   ├── seeder/                 # Demo data seed script
│   ├── utils/                   # Helpers (JWT, ApiError)
│   └── server.js
└── frontend/                 # Next.js 14 App Router client
    ├── app/                    # Pages & layouts
    ├── components/             # Reusable UI components
    ├── context/                # Auth & Cart context providers
    └── lib/                    # API client
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local install or `docker compose up -d`)
- A [Stripe](https://dashboard.stripe.com/register) account for test API keys (optional — the app runs without it, checkout will just be disabled)

### 1. Clone & install

```bash
git clone https://github.com/<your-username>/keycraft.git
cd keycraft

# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure environment variables

Copy the example env files and fill in your own values:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

`backend/.env`
```
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/keycraft
JWT_SECRET=replace_with_a_long_random_string
JWT_EXPIRES_IN=30d
CLIENT_URL=http://localhost:3000
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxx
```

`frontend/.env.local`
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxx
```

> Never commit real `.env` files — they're already listed in `.gitignore`.

### 3. Start MongoDB (Docker, optional)

```bash
docker compose up -d
```

### 4. Seed demo data (optional but recommended)

```bash
cd backend
npm run seed
```
Creates an admin user (`admin@keycraft.dev` / `Admin123!`), sample categories, and ~12 products.

### 5. Run the app

```bash
# terminal 1
cd backend && npm run dev

# terminal 2
cd frontend && npm run dev
```

Frontend: http://localhost:3000
API: http://localhost:5000/api

---

## 🔑 API Overview

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Create account | Public |
| POST | `/api/auth/login` | Log in | Public |
| GET | `/api/auth/me` | Current user profile | User |
| GET | `/api/products` | List products (search/filter/paginate) | Public |
| GET | `/api/products/:id` | Product detail | Public |
| POST | `/api/products` | Create product | Admin |
| PUT | `/api/products/:id` | Update product | Admin |
| DELETE | `/api/products/:id` | Delete product | Admin |
| GET | `/api/categories` | List categories | Public |
| POST | `/api/categories` | Create category | Admin |
| POST | `/api/reviews/:productId` | Add review | User |
| POST | `/api/orders` | Create order | User |
| GET | `/api/orders/mine` | My orders | User |
| GET | `/api/orders` | All orders | Admin |
| PUT | `/api/orders/:id/status` | Update order status | Admin |
| POST | `/api/orders/create-checkout-session` | Create Stripe session | User |
| POST | `/api/upload` | Upload product image | Admin |

Full request/response examples are documented inline in each route file.

---

## 🧪 Testing the API quickly

```bash
curl http://localhost:5000/api/products
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@keycraft.dev","password":"Admin123!"}'
```

---

## 📦 Deployment Notes

- **Backend:** deploy to Render / Railway / Fly.io. Set all `backend/.env` variables in the platform's dashboard.
- **Frontend:** deploy to Vercel. Set `NEXT_PUBLIC_API_URL` to your deployed backend URL.
- **Database:** use MongoDB Atlas for production; update `MONGO_URI`.
- Update `CLIENT_URL` on the backend to your deployed frontend origin so CORS allows it.

---

## 📄 License

MIT — see [LICENSE](./LICENSE).
