from app.models.users import User
from sqlalchemy.orm import Session

def list_vendors(db: Session):

    vendors = db.query(User).filter(
        User.role == "vendor"
        ).all()

    vendor_list = []
    for vendor in vendors:

        vendor_details = {
            "id": vendor.id,
            "name": vendor.username,
            "email": vendor.email,
            "status": vendor.status
        }
        
        vendor_list.append(vendor_details)
            
    return vendor_list