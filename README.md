# ShopSphere

A full-stack demo e-commerce application built with React + Vite + Tailwind CSS, Node.js + Express, and MySQL 8. It includes a product catalogue, search and category filters, customer registration/login, a shopping cart, demo checkout, inventory updates, and order history.

> This is a learning/demo application. Checkout does not collect payment information. Before production use, add a real payment provider, email verification, password reset, stronger session management, audit logging, tests, and production-grade secrets and deployment configuration.

## Requirements

- Docker Desktop with Docker Compose (recommended), or Node.js 22+ and MySQL 8.4.

## Run the complete stack with Docker

1. Open a terminal in this directory.
2. Copy the example environment file:

   ```bash
   cp .env.example .env
   ```

3. Start the application:

   ```bash
   docker compose up --build
   ```

4. Open:
   - Frontend: http://localhost:5173
   - Backend health: http://localhost:4000/health

The database is initialized with schema and sample products on the first start. The MySQL data is kept in a Docker volume named `shopsphere_mysql_data`.

To stop the stack while preserving data:

```bash
docker compose down
```

To stop and remove the local database volume as well (destructive):

```bash
docker compose down -v
```

## Run without Docker

1. Start a local MySQL 8.4 server and create a database and user using the values in `.env.example`.
2. Import `backend/src/db/schema.sql`, then `backend/src/db/seed.sql`.
3. Copy `.env.example` to `.env` in the project root and adjust credentials.
4. In terminal one:

   ```bash
   cd backend
   npm install
   npm run dev
   ```

5. In terminal two:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

Frontend: http://localhost:5173. API: http://localhost:4000.

## Main API endpoints

| Method | Endpoint | Purpose | Auth |
|---|---|---|---|
| GET | `/health` | API and database health | No |
| POST | `/api/auth/register` | Create customer account | No |
| POST | `/api/auth/login` | Sign in | No |
| GET | `/api/auth/me` | Current user | Bearer token |
| GET | `/api/products` | List/search/filter products | No |
| GET | `/api/products/categories` | List categories | No |
| GET | `/api/products/:id` | Product details | No |
| POST | `/api/orders` | Place demo order and decrement stock | Bearer token |
| GET | `/api/orders/my` | Current user's orders | Bearer token |

## Project layout

```text
shopsphere/
├── backend/
│   ├── src/
│   │   ├── db/             # MySQL pool, schema and seed data
│   │   ├── middleware/     # JWT authentication and admin guard
│   │   ├── routes/         # Auth, products and orders APIs
│   │   └── server.js
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/     # Layout and product card
│   │   ├── context/        # Auth and cart state
│   │   ├── lib/            # API client
│   │   ├── pages/          # Home, shop, product, cart, auth, checkout, orders
│   │   └── App.jsx
│   └── Dockerfile
├── docker-compose.yml
└── .env.example
```

## Notes

- Demo products use remote Unsplash image URLs, so product photography requires internet access in the browser.
- New registrations receive the `customer` role. There is no public admin registration route.
- The admin-only product creation API exists, but an admin account must be provisioned securely by a developer in the database before use.
- The default credentials and JWT secret are for local development only. Never reuse them in a shared or production environment.
