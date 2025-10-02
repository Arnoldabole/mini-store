"""
Mini-Store Backend API
FastAPI application with clean architecture
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.database import engine
from app.models import Base
from app.api.v1.api import api_router
from app.seeds.products import seed_products
from app.core.database import SessionLocal
from contextlib import asynccontextmanager

# Create database tables
# Base.metadata.create_all(bind=engine)

@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    with SessionLocal() as db:
        seed_products(db)
    yield  # app tourne
    # teardown éventuel

app = FastAPI(
    title="Mini-Store API",
    description="API REST pour Mini-Store - Gestion de produits et commandes",
    version="1.0.0",
    openapi_url=f"{settings.API_V1_STR}/openapi.json"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_HOSTS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API router
app.include_router(api_router, prefix=settings.API_V1_STR)

@app.get("/")
async def root():
    return {"message": "Mini-Store API", "version": "1.0.0"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}


