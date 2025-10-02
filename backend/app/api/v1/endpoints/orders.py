from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.api import deps
from app.crud.order import order as order_crud
from app.schemas.order import Order, OrderCreate, OrderUpdate
from app.core.database import get_db
from app.models.user import User

router = APIRouter()

@router.post("/", response_model=Order)
def create_order(
    *,
    db: Session = Depends(get_db),
    order_in: OrderCreate,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Create new order.
    """
    order = order_crud.create_with_items(
        db=db, obj_in=order_in, user_id=current_user.id
    )
    return order

@router.get("/", response_model=List[Order])
def read_orders(
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Retrieve orders for current user.
    """
    orders = order_crud.get_by_user(
        db=db, user_id=current_user.id, skip=skip, limit=limit
    )
    return orders

@router.get("/{id}", response_model=Order)
def read_order(
    *,
    db: Session = Depends(get_db),
    id: int,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Get order by ID.
    """
    order = order_crud.get(db=db, id=id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    if order.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not enough permissions")
    return order

@router.put("/{id}", response_model=Order)
def update_order(
    *,
    db: Session = Depends(get_db),
    id: int,
    order_in: OrderUpdate,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Update an order.
    """
    order = order_crud.get(db=db, id=id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    if order.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not enough permissions")
    order = order_crud.update(db=db, db_obj=order, obj_in=order_in)
    return order