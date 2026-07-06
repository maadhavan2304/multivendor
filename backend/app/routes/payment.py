from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.core.dependencies import verify_role
from app.services.payment_service import simulate_payment
from app.utils.response import success_response

router = APIRouter(prefix="/payment", tags=["Payment"])

@router.post("/simulate/{order_id}")
def simulate(
    order_id: int, 
    db: Session = Depends(get_db),
    user = Depends(verify_role("admin"))):

    result = simulate_payment(db, order_id)

    if not result:
        raise HTTPException(status_code=404, detail="Order not found")

    return success_response(
        message="Payment simulation completed",
        data=result
    )

