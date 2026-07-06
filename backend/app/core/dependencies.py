from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import JWTError
from sqlalchemy.orm import Session
from app.core.security import verify_token
from app.db.database import get_db
from app.models.users import User

security = HTTPBearer()

def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):
    token = credentials.credentials

    try:
        payload = verify_token(token)

        if payload is None:
            raise HTTPException(status_code=401, detail="invalid token")

        user_id = payload.get("id")

        if user_id is None:
            raise HTTPException(status_code=401, detail="User id not found")

        user = db.query(User).filter(User.id == user_id).first()

        if not user:
            HTTPException(status_code=401, detail="User not found")

        return user
    
    except JWTError:
        
       HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired token")


def verify_role(required_role: str):

    allowd_roles = []

    match(required_role):

        case "all":
            allowd_roles = ["admin", "vendor", "customer"]

        case "vendor":
            allowd_roles = ["vendor"]

        case "admin": 
            allowd_roles = ["admin"]

        case "customer":
            allowd_roles = ["customer"]

    def role_checker(current_user: User = Depends(get_current_user)):                
        if current_user.role not in allowd_roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access Denied!"
            )

        return current_user

    return role_checker