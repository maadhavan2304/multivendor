from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Float
from app.db.database import Base
from datetime import datetime

class Order(Base):

    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)

    customer_id = Column(Integer, ForeignKey("users.id"), nullable=False)

    total_price = Column(Float, nullable=False)

    order_status = Column(String(20), default="Pending")

    ordered_at = Column(DateTime, default= datetime.utcnow())
    
class OrderItems(Base):

    __tablename__ = "order_items"

    id = Column(Integer, primary_key=True, index=True)

    order_id = Column(Integer, ForeignKey("orders.id"), nullable= False)

    vendor_id = Column(Integer, ForeignKey("users.id"), nullable = False)

    product_id = Column(Integer, ForeignKey("products.id"), nullable = False)

    quantity = Column(Integer, nullable= False)

    price = Column(Float, nullable =False)
