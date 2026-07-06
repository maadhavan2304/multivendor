from sqlalchemy.orm import Session
from app.models.users import User
from app.core.security import hash_password, verify_password

def register_user(user_data, db: Session):

    existing_user = db.query(User).filter(User.email == user_data.email).first()

    if existing_user:
        return None

    new_user = User(
        username=user_data.username,
        email=user_data.email,
        password=hash_password(user_data.password),
        role=user_data.role
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user


def login_user(login_data, db: Session):

    user = db.query(User).filter(User.email == login_data.email).first()

    if not user:
        return None

    if not verify_password(login_data.password, user.password): # type: ignore
        return None

    return user

