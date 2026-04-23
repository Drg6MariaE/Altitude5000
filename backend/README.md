# Backend Preparation Notes

This folder contains SQL-first backend preparation for the next implementation stage.

## Database Stack

- PostgreSQL as primary relational database
- SQL migration scripts (starting with `schema.sql` and `seed.sql`)
- DBeaver as the database GUI for local development and query verification

## DBeaver Suggested Workflow

1. Create a PostgreSQL database named `altitude5000`.
2. Open DBeaver and create a PostgreSQL connection to local DB.
3. Run `backend/sql/schema.sql`.
4. Run `backend/sql/seed.sql`.
5. Validate key tables: `products`, `categories`, `orders`, `subscriptions`.

## Next Backend Coding Step

Implement Node/Express (or Nest) API services that align with contracts in `docs/api-contracts.md`, then swap frontend `mockStoreApi` with real HTTP clients.
