from pydantic import BaseModel

class CreateProduct(BaseModel):
    name:str
    description:str
    price:float
    stock:int
    category:str

class UpdateProduct(BaseModel):    
    name:str
    description:str 
    price:float
    stock:int
    category:str