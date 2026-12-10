# Dosth Admin

Admin frontend built with React, Vite, TypeScript, and Tailwind CSS.

## Getting started

Requires Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Copy `.env.example` to `.env.development` and set `VITE_API_BASE_URL` before
starting the app. For local development, use `http://localhost:8080`. Vite
proxies `/api` requests to this backend, avoiding browser CORS during local
development. The frontend appends endpoint paths under `/api/v1`; do not include
that path in the base URL.

## Scripts

| Command                    | Purpose                                              |
| -------------------------- | ---------------------------------------------------- |
| `npm run dev`              | Start the Vite development server on port 5174       |
| `npm run lint`             | Run ESLint across the codebase                       |
| `npm run format`           | Format supported files with Prettier                 |
| `npm run format:check`     | Check formatting without modifying files             |
| `npm run typecheck`        | Run the TypeScript project checks                    |
| `npm run build`            | Create a local development-mode build                |
| `npm run build:production` | Create a production build; requires an HTTPS API URL |

CI runs lint, formatting, type checking, and a production build on pushes and pull
requests.

## Project structure

```text
src/
  api/          API base URL validation, Axios client, endpoint paths
  components/   Shared controls and application layouts
  context/      Authentication session provider
  hooks/        Shared React hooks
  pages/        Admin login and user management
  permissions/  Roles and permission identifiers
  routes/       Route definitions and auth guard
  services/     API service functions
  types/        API and domain types
  utils/        Formatting, validation, and token storage
```

The root route (`/`) opens the admin login page when signed out and redirects
authenticated admins to `/dashboard`. Admin pages, including `/dashboard`, can
be previewed without authentication in Vite development mode; production keeps
them protected for admins. Other sidebar entries are placeholders and remain
disabled.

## API configuration

Copy `.env.staging.example` or `.env.production.example` to the corresponding
environment file and build with the matching Vite mode. Build separately for each
environment. The Vite configuration rejects missing API URLs and requires HTTPS
outside local development. Only localhost may use HTTP during development.

Vite embeds `VITE_` variables in the frontend bundle. Never put backend secrets,
database credentials, JWT signing keys, TOTP encryption keys, or other credentials
in these variables. For deployed frontends, configure the backend to allow the
exact frontend origin through CORS; use explicit origins and the minimum required
methods and headers.

The endpoint paths are centralized in `src/api/endpoints.ts`. Admin
authentication follows the backend DTOs: password login returns a challenge and
next step (`TOTP_ENROLLMENT` or `TOTP_VERIFICATION`); TOTP and recovery
verification exchange that challenge for access and rotating refresh tokens.
Keep API response DTOs separate from database row types.

The types in `src/types/database.types.ts` use the ERD's column names. The ERD
does not specify nullability or enum values, and database `bigint`/`numeric`
serialization depends on the backend driver, so those types intentionally allow
nulls and string-or-number values where applicable. These row types are not a
substitute for API response DTOs.
