import random
from fastapi import HTTPException
from sqlalchemy.orm import Session
from app.models.orders import Order, OrderItems
from app.models.products import Product


def simulate_payment(db: Session, order_id: int):

    order = db.query(Order).filter(Order.id == order_id).first()

    if not order:
        return None

    # Prevent duplicate payment
    if order.order_status == "Paid":  # type: ignore
        raise HTTPException(status_code=400, detail="Order is already paid")

    result = random.choice(["success", "failed"])

    # Get order items properly
    items = db.query(OrderItems).filter(
    OrderItems.order_id == order.id
    ).all()

    if result == "success":

    # STEP 1: validate stock first (important improvement)
        for item in items:

            product = db.query(Product).filter(
            Product.id == item.product_id
            ).first()

            if not product:
                raise HTTPException(status_code=404, detail="Product not found")

            if product.stock < item.quantity: # type: ignore
                raise HTTPException(
                status_code=400,
                detail=f"{product.name} insufficient stock"
            )

        # STEP 2: deduct stock AFTER validation
        for item in items:

            product = db.query(Product).filter(
                Product.id == item.product_id
            ).first()

            product.stock -= item.quantity  # type: ignore

        order.order_status = "Paid"  # type: ignore

    else:
        order.order_status = "Failed"  # type: ignore

    db.commit()
    db.refresh(order)

    return {
        "order_id": order.id,
        "status": order.order_status,
        "payment_result": result
    }