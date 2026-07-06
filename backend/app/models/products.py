from sqlalchemy import Column, Integer, String, Float, ForeignKey
from app.db.database import Base

class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)

    vendor_id = Column(Integer, ForeignKey("users.id"), nullable=False)    

    name = Column(String(100), nullable=False)

    description = Column(String(500), nullable=True)

    price = Column(Float, nullable=False)
    
    stock = Column(Integer, nullable=False)

    category = Column(String(50), nullable=False)


