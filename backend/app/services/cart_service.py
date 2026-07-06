from sqlalchemy.orm import Session
from app.models.carts import Cart, CartItems
from app.models.products import Product

def get_cart_id(db:Session, customer_id):

    cart = db.query(Cart).filter(Cart.customer_id == customer_id).first()

    if not cart:
        cart = Cart(customer_id = customer_id)
        db.add(cart)
        db.commit()
        db.refresh(cart)

    return cart


def create_cart_items(db:Session, customer_id:int, product_id:int, quantity:int):

    cart = get_cart_id(db,customer_id)

    product = db.query(Product).filter(Product.id == product_id).first()

    if not product:
        return None
    
    items = db.query(CartItems).filter(
        CartItems.product_id == product_id,
        CartItems.cart_id == cart.id
    ).first()

    if items:
        items.quantity += quantity # type: ignore

    else:
        item = CartItems(
            cart_id=cart.id,
            product_id=product_id,
            quantity=quantity
        )
        db.add(item)

    db.commit()
    db.refresh(cart)

    return cart    

def get_cart_items(db:Session, customer_id:int):

    cart = get_cart_id(db,customer_id)

    items = db.query(CartItems).filter(
        CartItems.cart_id == cart.id
    ).all()

    return {
        "cart_id": cart.id,
        "items": items
    }


def update_item(db: Session, customer_id: int, product_id: int, quantity: int):

    cart = get_cart_id(db, customer_id)

    item = db.query(CartItems).filter(
        CartItems.cart_id == cart.id,
        CartItems.product_id == product_id
    ).first()

    if not item:
        return None

    item.quantity = quantity # type: ignore
    db.commit()
    db.refresh(item)

    return item

def remove_item(db: Session, customer_id: int, product_id: int):

    cart = get_cart_id(db, customer_id)

    item = db.query(CartItems).filter(
        CartItems.cart_id == cart.id,
        CartItems.product_id == product_id
    ).first()

    if not item:
        return None

    db.delete(item)
    db.commit()

    return True