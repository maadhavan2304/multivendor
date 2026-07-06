from pydantic import BaseModel

class UpdateOrderStatus(BaseModel):
    status:str