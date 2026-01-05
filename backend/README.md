# Merch Store Backend

FastAPI backend for the Merch Store application.

## Setup

1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Set environment variables:
   - `DATABASE_URL`: Database connection string
   - `SECRET_KEY`: JWT secret key

3. Run migrations:
   ```bash
   alembic upgrade head
   ```

4. Start the server:
   ```bash
   uvicorn app.main:app --reload
   ```

## API Documentation

Visit `http://localhost:8000/docs` for Swagger UI.

## Docker

```bash
docker-compose up --build
```