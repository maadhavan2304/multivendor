from fastapi import Depends, APIRouter, HTTPException
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.services.auth_service import register_user, login_user
from app.schemas.auth import RegisterSchema, LoginSchema
from app.core.security import create_access_token
from app.utils.response import success_response


router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/register")
def register(user: RegisterSchema, db: Session = Depends(get_db)):

    new_user = register_user(user, db)

    if not new_user:
        raise HTTPException(status_code=400, detail="Email already exists")

    return success_response(message ="User registered successfully")

@router.post("/login")
def login(user: LoginSchema, db: Session = Depends(get_db)):

    existing_user = login_user(user, db)

    if not existing_user:
        raise HTTPException(status_code=401, detail="Invalid email or password")

    data =  { "id": existing_user.id }

    # ACCESS TOKEN GENERATED    
    access_token = create_access_token(data)

    result = {
        "access_token": access_token,
        "token_type": "bearer",
        "username": existing_user.username,
        "role": existing_user.role             
    }

    return success_response(
        message = "Login successful!",
        data = result
    )