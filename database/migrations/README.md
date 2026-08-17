# Database Migrations

This directory is reserved for database schema migrations (e.g. Alembic for SQLAlchemy or raw SQL migration files).

### Initializing Alembic (if needed)
```bash
alembic init migrations
```
The application database auto-creates tables and seeds baseline data on startup if `placement_prep.db` does not exist.
