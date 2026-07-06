from sqlalchemy.orm import Session
from fastapi import HTTPException
from app.models.orders import Order, OrderItems
from app.models.products import Product
from app.models.carts import Cart, CartItems

def create_order(db: Session, customer_id: int):

    customer_cart = db.query(Cart).filter(
        Cart.customer_id == customer_id
    ).first()

    if not customer_cart:
        raise HTTPException(status_code=404, detail="Cart not found")

    cart_items = db.query(CartItems).filter(
        CartItems.cart_id == customer_cart.id
    ).all()

    if not cart_items:
        raise HTTPException(status_code=404, detail="Cart is empty")

    total_price = 0

    # Validate stock + calculate price
    for item in cart_items:

        product = db.query(Product).filter(
            Product.id == item.product_id
        ).first()

        if not product:
            raise HTTPException(status_code=404, detail="Product not found")

        if item.quantity > product.stock: # type: ignore
            raise HTTPException(
                status_code=400,
                detail=f"{product.name} is out of stock"
            )

        total_price += product.price * item.quantity

    # Create Order
    new_order = Order(
        customer_id=customer_id,
        total_price=total_price,
        order_status="Pending"
    )

    db.add(new_order)
    db.commit()
    db.refresh(new_order)

    # Create Order Items + reduce stock
    for item in cart_items:

        product = db.query(Product).filter(
            Product.id == item.product_id
        ).first()

        order_item = OrderItems(
            order_id=new_order.id,
            vendor_id=product.vendor_id, # type: ignore
            product_id=product.id, # type: ignore
            quantity=item.quantity,
            price=product.price # type: ignore
        )

        db.add(order_item)

    db.commit()

    # Clear cart
    for item in cart_items:
        db.delete(item)

    db.commit()

    # IMPORTANT: return clean dict (NOT SQLAlchemy object)
    return {
        "id": new_order.id,
        "customer_id": new_order.customer_id,
        "total_price": new_order.total_price,
        "order_status": new_order.order_status
    }

    
def get_orders(db:Session, customer_id:int):

    orders = db.query(Order).filter(
        Order.customer_id == customer_id
    ).all()

    return orders


def get_order(db, order_id, customer_id):

    order = db.query(Order).filter(
        Order.id == order_id,
        Order.customer_id == customer_id
    ).first()

    if not order:
        return None

    items = db.query(OrderItems).filter(
        OrderItems.order_id == order.id
    ).all()

    return {
        "id": order.id,
        "total_price": order.total_price,
        "order_status": order.order_status,
        "items": [
            {
                "product_id": i.product_id,
                "quantity": i.quantity,
                "price": i.price
            }
            for i in items
        ]
    }

def update_order(db:Session, order_id:int, status:str):

    order = (
        db.query(Order).filter(
        Order.id == order_id
    ).first()
    )

    if not order:
        return None

    order.order_status = status #type:ignore
    
    db.commit()
    db.refresh(order)

    return order