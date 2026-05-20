# Threat Model

## Project Overview

This project is a small pnpm monorepo that deploys a public-facing React/Vite portfolio site plus a minimal Express API server backed by PostgreSQL-ready shared libraries. In the current production state, the deployed app appears to be a static portfolio with a public health-check endpoint; the mockup sandbox artifact is a development-only preview surface and is not treated as production-reachable.

## Assets

- **Public site integrity** -- the portfolio content and frontend bundle must not be altered or turned into a script execution vector, since the site is publicly reachable.
- **Deployment and infrastructure secrets** -- `DATABASE_URL` and any future API or auth secrets must remain server-side and never leak into client bundles or logs.
- **Server availability and integrity** -- the Express service and any future database-backed routes must resist injection and abusive inputs that could crash the service or expose backend internals.
- **Future user or business data** -- the repo already includes shared DB and API client packages, so future expansion could quickly make the API sensitive even though the current production surface is minimal.

## Trust Boundaries

- **Browser to API** -- all requests from the public internet into `artifacts/api-server/` cross an untrusted boundary; request bodies, headers, and query parameters must be treated as attacker-controlled.
- **API to database** -- `lib/db/` holds direct database connectivity through `DATABASE_URL`; any future unsafe query construction would expose the full data store.
- **Build-time server code to client bundle** -- only explicitly public values may cross from server/build configuration into the Vite frontend bundle.
- **Production vs dev-only artifacts** -- `artifacts/mockup-sandbox/` is a development preview surface and should be ignored for production vulnerability reporting unless deployment routing changes make it reachable.

## Scan Anchors

- Production entry points: `artifacts/api-server/src/index.ts`, `artifacts/api-server/src/app.ts`, `artifacts/portfolio/src/main.tsx`.
- Highest-risk code areas for future scans: `artifacts/api-server/src/routes/`, `artifacts/api-server/src/middlewares/`, `lib/db/src/`, and any auth/session code added later.
- Public surface today: portfolio frontend and `/api/healthz`.
- Authenticated/admin surfaces: none currently implemented.
- Dev-only area usually out of scope: `artifacts/mockup-sandbox/`.

## Threat Categories

### Tampering

Because every inbound request to the API crosses a public boundary, server-side input validation must remain mandatory for every new route. If future endpoints begin accepting identifiers, filters, or URLs, the backend must enforce schema validation and must not trust client-calculated values or client-side business rules.

### Information Disclosure

The main disclosure risks in this project are accidental exposure of secrets through client bundles, logs, or error responses, and future over-broad API responses once database-backed routes exist. Server secrets such as `DATABASE_URL` must remain confined to server-only code, logs must continue redacting credential-bearing headers, and production error paths must avoid stack traces or raw database details.

### Denial of Service

The current API is minimal, but any future public endpoints that perform heavy work, database access, or third-party calls will need rate limiting, bounded request sizes, and timeouts. Since the service is publicly reachable, unauthenticated expensive routes would otherwise create an easy resource exhaustion target.

### Elevation of Privilege

There is no auth or role model today, but the repo already contains server and database foundations that could grow into privileged APIs. Any future authenticated or admin functionality must enforce authorization server-side on every route, and all database access must remain parameterized to prevent injection-driven privilege escalation.
