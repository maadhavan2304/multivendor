from sqlalchemy import Column, Integer, String
from app.db.database import Base

class User(Base):

    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    
    username = Column(String(50), unique=True, nullable=False)

    password = Column(String(10), nullable= False)    

    email = Column(String(50), unique= True, nullable= False)

    role = Column(String(50), default= "customer")

    status = Column(String(20),default="active")
