from sqlalchemy import Column, Integer, ForeignKey, Float
from app.db.database import Base

class Cart(Base):

    __tablename__ = "cart"

    id = Column(Integer, primary_key=True, index=True)

    customer_id = Column(Integer, ForeignKey("users.id"), nullable= False)

class CartItems(Base):

    __tablename__ = "cart_items"

    id = Column(Integer, primary_key=True, index=True)

    cart_id = Column(Integer, ForeignKey("cart.id"), nullable= False)

    product_id = Column(Integer, ForeignKey("products.id"), nullable= False)

    quantity = Column(Integer, nullable=False)


