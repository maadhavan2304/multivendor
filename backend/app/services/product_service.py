from sqlalchemy.orm import Session
from app.models.products import Product

def create_product(product_data, vendor_id:int, db:Session):

    new_product = Product(
        name=product_data.name,
        description=product_data.description,
        price=product_data.price,
        stock=product_data.stock,
        category=product_data.category,
        vendor_id=vendor_id
    )
    db.add(new_product)
    db.commit()
    db.refresh(new_product)

    return new_product

def view_products(db:Session):

    return db.query(Product).all()
   
def get_product_by_id(product_id: int, db: Session):

    return db.query(Product).filter(Product.id == product_id).first()

def get_vendor_products(vendor_id: int, db: Session):

    return db.query(Product).filter(Product.vendor_id == vendor_id).all()

def update_product(product_id: int, vendor_id: int, product_data, db: Session):

    product = db.query(Product).filter(
        Product.id == product_id,
        Product.vendor_id == vendor_id
    ).first()

    if not product:
        return None

    product.name = product_data.name
    product.description = product_data.description
    product.price = product_data.price
    product.stock = product_data.stock
    product.category = product_data.category

    db.commit()
    db.refresh(product)

    return product

def delete_product(product_id: int, vendor_id: int, db: Session):

    product = db.query(Product).filter(
        Product.id == product_id,
        Product.vendor_id == vendor_id
    ).first()

    if not product:
        return None

    db.delete(product)
    db.commit()

    return True

