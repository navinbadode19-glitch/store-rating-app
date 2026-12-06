# StoreRate — Store Rating Platform

A full-stack store rating platform with role-based access control for **admins**, **normal users**, and **store owners**.

## Tech Stack

| Layer      | Technology                                    |
|------------|-----------------------------------------------|
| Frontend   | React (Vite), Redux Toolkit, React Router, Axios |
| Backend    | Node.js, Express.js (REST API)                |
| Database   | MySQL 8 with Sequelize ORM                    |
| Auth       | JWT + bcrypt                                  |
| Validation | Joi (backend), matching rules in React forms  |

## Prerequisites

- **Node.js** v20+
- **MySQL** 8.0+
- **npm** v10+

## Quick Start

### 1. Database Setup

Create the MySQL database:

```sql
CREATE DATABASE store_rating_db;
```

### 2. Backend Setup

```bash
cd backend

# Configure environment
cp .env.example .env
# Edit .env and set your DB_PASS and JWT_SECRET

# Install dependencies
npm install

# Seed the database (creates tables + sample data)
npm run seed

# Start the server
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The frontend runs at `http://localhost:5173` and the API at `http://localhost:5000`.

## Deploying to Vercel

Deploy the frontend and API as **two Vercel projects** from this Git repository.
The API is an Express app exported from `backend/src/app.js`, which Vercel detects
when the backend project root is set to `backend`.

### 1. Prepare a production database

Use a hosted MySQL 8 provider that accepts connections from Vercel. Create a
database and a database user with access to it. Do not use the local `.env`
credentials or the sample accounts in production.

Before deploying, run the schema and create an initial admin using the
production database credentials in `backend/.env`:

```powershell
Set-Location backend
npm install
npm run db:sync

# Use a unique password; these values are read only by the local CLI command.
$env:ADMIN_NAME = 'Production Administrator'
$env:ADMIN_EMAIL = 'admin@your-domain.com'
$env:ADMIN_PASSWORD = 'use-a-unique-strong-password'
npm run create-admin

Remove-Item Env:ADMIN_NAME, Env:ADMIN_EMAIL, Env:ADMIN_PASSWORD
```

The admin password must be 8–16 characters and include an uppercase letter and
a special character. `npm run seed` is for local demo data and refuses to run
when `NODE_ENV=production`.

### 2. Deploy the API

Create a Vercel project connected to this repository with **Root Directory**
set to `backend`. Add these Production Environment Variables:

| Variable | Value |
|---|---|
| `DB_HOST` | Hosted MySQL hostname |
| `DB_PORT` | MySQL port, usually `3306` |
| `DB_NAME` | Database name |
| `DB_USER` | Database user |
| `DB_PASS` | Database password |
| `DB_SSL` | `true` if required by your provider; otherwise `false` |
| `DB_POOL_MAX` | `2` |
| `JWT_SECRET` | A unique random secret, not a sample value |
| `CORS_ORIGIN` | Exact frontend production URL, e.g. `https://your-site.vercel.app` |

Deploy and note the API project URL, such as
`https://your-api.vercel.app`.

### 3. Deploy the frontend

Create a second Vercel project from the same repository with **Root Directory**
set to `frontend`. Set `VITE_API_URL` to the API URL plus `/api`, for example
`https://your-api.vercel.app/api`, then deploy.

Set the final frontend URL in the API project's `CORS_ORIGIN` and redeploy the
API. If you also use Vercel Preview deployments, add their exact frontend URLs
as comma-separated origins. Vite embeds `VITE_API_URL` at build time, so redeploy
the frontend after changing it.

Keep all real credentials in Vercel Environment Variables or local ignored
`.env` files. Never commit them. The default credentials below are only for
local demo data and must not be used on a public deployment.

## Default Credentials (after seeding)

| Role  | Email                      | Password    |
|-------|----------------------------|-------------|
| Admin | admin@storerating.com      | Admin@1234  |
| Owner | owner@storerating.com      | Owner@1234  |
| Owner | owner2@storerating.com     | Owner@1234  |
| Owner | owner3@storerating.com     | Owner@1234  |
| Owner | owner4@storerating.com     | Owner@1234  |
| Owner | owner5@storerating.com     | Owner@1234  |
| Owner | owner6@storerating.com     | Owner@1234  |
| User  | user1@storerating.com to user6@storerating.com | User@12345 |

## API Endpoints

| Method | Endpoint             | Role      | Description                                  |
|--------|----------------------|-----------|----------------------------------------------|
| POST   | /api/auth/register   | public    | Normal user signup                           |
| POST   | /api/auth/login      | public    | Returns JWT token and role                   |
| PUT    | /api/auth/password   | user, owner | Change password                            |
| GET    | /api/admin/dashboard | admin     | Platform statistics                          |
| POST   | /api/admin/users     | admin     | Create user/admin/owner                      |
| GET    | /api/admin/users     | admin     | List users (filter + sort)                   |
| GET    | /api/admin/users/:id | admin     | User details + store avg if owner            |
| POST   | /api/admin/stores    | admin     | Create store                                 |
| GET    | /api/admin/stores    | admin     | List stores (filter + sort + avg rating)     |
| GET    | /api/stores          | user      | Browse stores with overall + personal rating |
| POST   | /api/stores/:id/rating | user   | Submit rating (1-5)                          |
| PUT    | /api/stores/:id/rating | user   | Update own rating                            |
| GET    | /api/owner/store     | owner     | Store dashboard with raters list             |

## Validation Rules

| Field    | Rule                                                                  |
|----------|-----------------------------------------------------------------------|
| Name     | 20–60 characters (users and stores)                                  |
| Email    | Valid email format                                                    |
| Password | 8–16 chars, at least one uppercase letter and one special character   |
| Address  | Maximum 400 characters                                                |
| Rating   | Integer 1–5                                                           |

## Project Structure

```
store-rating-app/
├── backend/
│   ├── src/
│   │   ├── config/         # Database connection
│   │   ├── models/         # Sequelize models (User, Store, Rating)
│   │   ├── routes/         # Express route handlers
│   │   ├── controllers/    # Business logic
│   │   ├── middleware/     # verifyToken, allowRoles, validate, errorHandler
│   │   ├── validators/    # Joi schemas
│   │   ├── utils/         # Rating rounding helper
│   │   └── app.js         # Express app setup
│   ├── seed.js            # Database seeder
│   ├── server.js          # Entry point
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── api/           # Axios instance with JWT interceptor
│   │   ├── store/         # Redux store + auth slice
│   │   ├── components/    # Navbar, DataTable, StarRating, ProtectedRoute
│   │   ├── pages/         # Role-based page components
│   │   ├── utils/         # Validation rules, role home routes
│   │   └── App.jsx        # Routes + Redux Provider
│   └── .env.example
└── README.md
```
