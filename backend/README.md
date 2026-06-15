# URL Shortener API

Express, PostgreSQL, JWT, bcrypt, and raw SQL migrations.

## Setup

```bash
cp .env.example .env
npm install
npm run migrate
npm run dev
```

Create a PostgreSQL database first:

```sql
CREATE DATABASE url_shortener;
```

Or run the initialization script from a PostgreSQL admin database:

```bash
psql -U postgres -d postgres -f scripts/init-db.sql
```

## Endpoints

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
