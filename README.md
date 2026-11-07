# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## API configuration

Set `VITE_API_BASE_URL` to the backend origin before starting or building the frontend. The API client appends paths under `/api/v1`; do not include that path in the base URL.

| Environment | Example origin | Vite configuration |
| --- | --- | --- |
| Local | `http://localhost:8080` | Copy `.env.example` to `.env.development` |
| Staging | `https://api-staging.example.com` | Copy `.env.staging.example` to `.env.staging`, then build with `npm run build -- --mode staging` |
| Production | `https://api.example.com` | Copy `.env.production.example` to `.env.production`, then build with `npm run build` |

Vite embeds this value into the frontend build, so build separately for each environment. Local HTTP is allowed only for localhost during development; staging and production must use HTTPS. Environment variables prefixed with `VITE_` are public in the built app: never put backend secrets, database credentials, JWT signing keys, or TOTP encryption keys in them.

The backend must allow the exact frontend origin through CORS. Use explicit origins and the minimum required methods and headers; do not use wildcard origins for authenticated production traffic. Enable credentialed requests only if the agreed backend contract uses cookies.

The frontend endpoint paths are centralized in `src/api/endpoints.ts`. The database ERD does not define HTTP DTOs, token delivery, or cookie behavior; confirm those with the backend API contract before wiring enrollment, recovery, refresh rotation, or logout.

The `src/types/database.types.ts` models use the ERD's column names. The ERD does not show nullability or enum values, and database `bigint`/`numeric` serialization depends on the backend driver, so those types intentionally allow nulls and string-or-number values where applicable. These row types are not a substitute for API response DTOs.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
