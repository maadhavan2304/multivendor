from pydantic import BaseModel

class CreateCartItems(BaseModel):
    product_id:int
    quantity:int

class UpdateCartItems(BaseModel):
    quantity:int    


    