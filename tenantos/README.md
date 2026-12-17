# TenantOS - Multi-Tenant B2B SaaS

TenantOS is a multi-tenant B2B SaaS platform where each company (tenant) gets its own subdomain and its own branding. The same codebase serves every tenant, and the tenant is resolved from the URL.

## Week 1 Features

- **Tenant resolution:** an Express middleware extracts the subdomain from the request host and finds the matching tenant.
- **Master database:** a central MongoDB database that maps each subdomain to its tenant details (name, branding, database connection string).
- **Wildcard UI:** the React app reads the current host, detects the tenant, and shows a tenant-specific login screen.

## Tech Stack

- **Frontend:** React (Vite), React Router
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose

## Project Structure

```
tenantos/
  server/
    config/        # Master DB connection
    middleware/    # Tenant resolution middleware
    models/        # Tenant schema
    index.js       # Express app
    seed.js        # Seeds demo tenants
  client/
    src/
      api/         # API calls
      pages/       # Login page
      utils/       # Subdomain helper
```

## Prerequisites

- Node.js 18 or later
- MongoDB running locally (or a MongoDB Atlas connection string)

## Setup

### 1. Backend

```bash
cd server
npm install
```

Create `server/.env`:

```
PORT=5000
MASTER_DB_URI=mongodb://127.0.0.1:27017/tenantos_master
BASE_DOMAIN=localhost
```

Seed the demo tenants and start the server:

```bash
npm run seed
npm run dev
```

### 2. Frontend

```bash
cd client
npm install
npm run dev
```

## Testing

Chrome and Edge resolve `*.localhost` automatically, so no hosts file changes are needed.

| URL | Expected result |
|---|---|
| http://acme.localhost:5173 | Acme Corp login page (red theme) |
| http://globex.localhost:5173 | Globex login page (blue theme) |
| http://foo.localhost:5173 | "Workspace not found" |
| http://localhost:5173 | Welcome message |

You can also test the API directly:

```bash
curl.exe -H "x-tenant-host: acme.localhost" http://localhost:5000/api/tenant/info
```

## API

### `GET /api/tenant/info`

Returns the public details of the current tenant. The tenant is resolved from the `x-tenant-host` header, or from the request hostname if the header is missing.

**Response (200):**

```json
{
  "name": "Acme Corp",
  "subdomain": "acme",
  "branding": { "primaryColor": "#e11d48", "logoUrl": "" }
}
```

**Errors:**
- `400` - no tenant specified
- `404` - tenant not found

The tenant's database connection string (`dbUri`) is never returned by any endpoint.

## Notes

In production, a wildcard DNS record (for example `*.tenantos.com`) is required. For local development, `*.localhost` works the same way.

## Roadmap

- **Week 2:** Mongoose connection pooling, data segregation between tenants, dynamic theming
- **Week 3:** Role-based access control (RBAC) and role management UI
- **Week 4:** Stripe metered billing and final polish