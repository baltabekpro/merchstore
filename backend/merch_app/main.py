from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from merch_app.database import engine
from merch_app.models import Base
from merch_app.routes import auth, users, badges, products, orders, transactions, news, admin

# Create database tables only in production/main app
# Don't create during imports - let tests handle their own setup
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Merch Store API", version="1.0.0")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001", "http://127.0.0.1:3000", "http://127.0.0.1:3001"],  # Frontend URLs
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])
app.include_router(users.router, prefix="/api/v1/users", tags=["users"])
app.include_router(badges.router, prefix="/api/v1/badges", tags=["badges"])
app.include_router(products.router, prefix="/api/v1/products", tags=["products"])
app.include_router(orders.router, prefix="/api/v1/orders", tags=["orders"])
app.include_router(transactions.router, prefix="/api/v1/transactions", tags=["transactions"])
app.include_router(news.router, prefix="/api/v1/news", tags=["news"])
app.include_router(admin.router, prefix="/api/v1/admin", tags=["admin"])

@app.get("/")
def read_root():
    return {"message": "Merch Store API"}