from sqlalchemy.orm import Session
from app.models.orders import OrderItems, Order
from app.models.products import Product
from app.models.users import User

def list_vendor_orders(db: Session, vendor_id: int):

    orders = (
        db.query(
            OrderItems,
            Product.name,
            User.username,
            Order.order_status
        )
        .join(Product, Product.id == OrderItems.product_id)
        .join(Order, Order.id == OrderItems.order_id)
        .join(User, User.id == Order.customer_id)
        .filter(OrderItems.vendor_id == vendor_id)
        .all()
    )

    return [
        {
            "order_id": item.OrderItems.order_id,
            "customer": item.username,
            "product": item.name,
            "quantity": item.OrderItems.quantity,
            "price": item.OrderItems.price,
            "status": item.order_status
        }
        for item in orders
    ]