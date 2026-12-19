

# IMDC Website

A refreshed, responsive website for IMDC, built to present the organization and its medical billing and related services. The site reuses the source website's content, imagery, and brand colors in a modern React interface.

## Live Website

[https://imdc.us/](https://imdc.us/)

## Project Structure

- `artifacts/IMDC_Website` — public-facing website built with React, TypeScript, and Vite.
- `artifacts/api-server` — Express API service.
- `lib` — shared workspace packages for API clients, API schemas, and database access.
- `scripts` — workspace maintenance and project scripts.

## Requirements

- Node.js 24
- pnpm

## Installation

Install dependencies from the repository root:

```sh
pnpm install
```

## Development

Start the website:

```sh
pnpm --filter @workspace/imdc-website run dev
```

Start the API server in a separate terminal when working on API-backed features:

```sh
pnpm --filter @workspace/api-server run dev
```

## Build and Typecheck

The website and API can also be built and typechecked from the repository root:

```sh
pnpm run typecheck
pnpm run build
```

## Database

Database commands and configuration are documented in `lib/db`. Database operations require the appropriate environment configuration.

## License

MIT

