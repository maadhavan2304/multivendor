from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.core.dependencies import verify_role
from app.models.users import User
from app.services.admin_service import list_vendors
from app.utils.response import success_response

router = APIRouter(prefix="/admin", tags=["Administration"])

@router.get("/vendors")
def list_all_vendors(
    db: Session = Depends(get_db),
    current_user: User = Depends(verify_role("admin"))
):

    vendors = list_vendors(db)

    return success_response(
        message="Vendors retrieved successfully",
        data=vendors
    )