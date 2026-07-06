from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.core.dependencies import verify_role
from app.utils.response import success_response
from app.schemas.carts import CreateCartItems, UpdateCartItems
from app.services.cart_service import(
    create_cart_items,
    get_cart_items,
    update_item,
    remove_item
)

router = APIRouter(prefix="/cart", tags=["Cart"])

@router.post("/")
def add_cart(
    item: CreateCartItems, 
    db:Session = Depends(get_db), 
    user = Depends(verify_role("customer"))
    ):

    cart = create_cart_items(db, user.id, item.product_id, item.quantity)

    if not cart:
        raise HTTPException(status_code=404,detail="Product not found")
    
    return success_response(
        message="Added to the cart",
        data = cart
    )


@router.get("/list")
def list_cart(
    db:Session = Depends(get_db),
    user = Depends(verify_role("customer"))
    ):

    cart_items = get_cart_items(db,user.id)

    return success_response(
        message = "Cart items fetched",
        data = cart_items
    )

@router.put("/edit")
def edit_cart(
    item: UpdateCartItems,
    product_id:int,
    db:Session = Depends(get_db),
    user = Depends(verify_role("customer"))
):
    updated_cart = update_item(db, user.id, product_id, item.quantity)

    if not updated_cart:
        raise HTTPException(status_code=404,detail="Cart not updated")

    return success_response(
        message = "Cart item updated",
        data = updated_cart
    )

@router.delete("/remove")
def remove_cart(
    product_id:int,
    db:Session = Depends(get_db),
    user = Depends(verify_role("customer"))
):
    remove_cart = remove_item(db,user.id,product_id)

    if not remove_cart:
        raise HTTPException(status_code=404,detail="Cart not deleted")
    
    return success_response(
        message="Cart Items removed"
    )