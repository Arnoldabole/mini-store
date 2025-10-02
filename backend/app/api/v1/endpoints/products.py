from typing import Any, List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.api import deps
from app.crud.product import product as product_crud
from app.schemas.product import Product, ProductCreate, ProductUpdate
from app.core.database import get_db
from app.models.user import User

router = APIRouter()

@router.get("/", response_model=List[Product])
def read_products(
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = Query(default=100, lte=100),
    category: Optional[str] = None,
    search: Optional[str] = None,
) -> Any:
    """
    Retrieve products with optional filtering by category or search term.
    """
    if search:
        products = product_crud.search(db=db, query=search, skip=skip, limit=limit)
    elif category:
        products = product_crud.get_by_category(
            db=db, category=category, skip=skip, limit=limit
        )
    else:
        products = product_crud.get_active(db=db, skip=skip, limit=limit)
    return products

@router.post("/", response_model=Product)
def create_product(
    *,
    db: Session = Depends(get_db),
    product_in: ProductCreate,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Create new product.
    """
    product = product_crud.create(db=db, obj_in=product_in)
    return product

@router.get("/{id}", response_model=Product)
def read_product(
    *,
    db: Session = Depends(get_db),
    id: int,
) -> Any:
    """
    Get product by ID.
    """
    product = product_crud.get(db=db, id=id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product

@router.put("/{id}", response_model=Product)
def update_product(
    *,
    db: Session = Depends(get_db),
    id: int,
    product_in: ProductUpdate,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Update a product.
    """
    product = product_crud.get(db=db, id=id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    product = product_crud.update(db=db, db_obj=product, obj_in=product_in)
    return product

@router.delete("/{id}", response_model=Product)
def delete_product(
    *,
    db: Session = Depends(get_db),
    id: int,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Delete a product.
    """
    product = product_crud.get(db=db, id=id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    product = product_crud.remove(db=db, id=id)
    return product