from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.core.dependencies import verify_role

from app.models.users import User
from app.schemas.orders import UpdateOrderStatus

from app.services.order_service import (
    create_order,
    get_orders,
    get_order,
    update_order
)

from app.utils.response import success_response


router = APIRouter(prefix="/orders", tags=["Orders"])

@router.post("/")
def add_order(
    db:Session = Depends(get_db),
    user = Depends(verify_role("customer"))
):
    order = create_order(db, user.id)

    return success_response(
        message="New order added",
        data = order
    )

@router.get("/list")
def list_orders(
    db:Session = Depends(get_db),
    user = Depends(verify_role("customer"))
):  
    orders = get_orders(db,user.id)
    
    return success_response(
        message="Fetched order list",
        data = orders
    )        
    
@router.get("/view")
def view_order(
    order_id:int,
    db:Session = Depends(get_db),
    user = Depends(verify_role("customer"))  
):
    order = get_order(db, order_id, user.id)

    return success_response(
        message="Fetched orders details",
        data = order
    )     

@router.put("/edit")
def edit_order(
    order_id:int,
    order: UpdateOrderStatus,
    db:Session = Depends(get_db),
    user = Depends(verify_role("admin"))  
):
    updated_order = update_order(db,order_id,order.status)

    if not updated_order:
        raise HTTPException(
            status_code=404,
            detail="Order not found"
        )

    return success_response(
        message="Order status updated successfully",
        data=updated_order
    )