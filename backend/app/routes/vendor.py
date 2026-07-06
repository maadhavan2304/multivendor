from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.core.dependencies import verify_role
from app.services.vendor_service import list_vendor_orders
from app.utils.response import success_response

router = APIRouter(prefix="/vendor",tags=["Vendor"])

@router.get("/orders")
def list_orders(
    db: Session = Depends(get_db),
    user = Depends(verify_role("vendor"))
):

    orders = list_vendor_orders(db, user.id)

    return success_response(
        message="Vendor orders retrieved successfully",
        data=orders
    )