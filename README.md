# URL Shortener

A full-stack URL shortener built with Node.js, Express, PostgreSQL, JWT authentication, React, Vite, ShadCN-style components, and Tailwind CSS.

## Structure

```text
backend/
  src/
    config/
    middleware/
    controllers/
    services/
    repositories/
    routes/
    validators/
    utils/
    migrations/
    app.js
    server.js
frontend/
  src/
    api/
    components/
    pages/
    layouts/
    hooks/
    contexts/
    lib/
    App.jsx
```

## Prerequisites

- Node.js 20+
- PostgreSQL 14+

## Database

Create the database:

```sql
CREATE DATABASE url_shortener;
```

Or run:

```bash
psql -U postgres -d postgres -f backend/scripts/init-db.sql
```

## Backend

```bash
cd backend
cp .env.example .env
npm install
npm run migrate
npm run dev
```

The API defaults to `http://localhost:5000`.

## Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The app defaults to `http://localhost:5173`.

## API

Authentication:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

URLs:

- `POST /api/urls`
- `GET /api/urls`
- `GET /api/urls/:id`
- `PUT /api/urls/:id`
- `DELETE /api/urls/:id`

Redirect:

- `GET /:shortCode`

## Notes

- Uses raw SQL through the `pg` driver.
- Uses UUID primary keys with PostgreSQL `pgcrypto`.
- URL ownership is enforced in repository queries with `user_id`.
- Logout is stateless JWT logout: the frontend clears the token and the backend exposes a protected endpoint for flow consistency.

## Assumptions Made

1. **Local Environments**: The application is configured to run on localhost. The backend runs on `http://localhost:5000` and the frontend on `http://localhost:5173`.
2. **Client Metadata Capture**: Visit records extract IP addresses and User Agents directly from request headers. In local development environments, the IP might resolve to IPv6 loopback (`::1` or `::ffff:127.0.0.1`).
3. **Database Availability**: A local instance of PostgreSQL is running on standard port `5432` with credentials matching the `.env` file configuration.

## Architecture and AI Planning Document

### 🏗 Architecture Diagram

```mermaid
graph TD
    User([User Browser]) -->|Clicks Short URL| LoadBalancer[Express Server]
    User -->|Interacts with UI| ReactApp[Vite React Frontend]
    ReactApp -->|REST API Requests| ExpressAPI[Express REST API /api]
    ExpressAPI -->|Runs Queries| PG[(PostgreSQL Database)]
    LoadBalancer -->|Updates Clicks & Redirects| PG
```

### ⚙ AI Planning Overview
The application was extended from a basic shortener to a comprehensive analytics platform using the following steps:
1. **Schema Design**: Created an `url_visits` tracking table referencing `urls` via a Foreign Key to log every redirection action.
2. **Repository & Controller Integration**: Joins were added to standard URL list endpoints so the dashboard shows the aggregated total clicks instantly. The resolver service was updated to intercept client headers (User Agent, IP, Referer) and log them on every short-link visit.
3. **Frontend Analytics Pages**: A dedicated route and analytics page were designed with responsive Tailwind utility classes, featuring detailed client log tables and summary cards.

## Video Demonstration

A video walkthrough demonstrating the application features, code structure, and analytics dashboards can be viewed at:
- **Loom Demonstration Video**: [https://loom.com/share/placeholder-video-link-here](https://loom.com/share/placeholder-video-link-here)

---
This project is a part of a hackathon run by https://katomaran.com
