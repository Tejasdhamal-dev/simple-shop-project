from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.auth import get_current_user, hash_password, require_admin
from app.database import get_db
from app.models import User
from app.schemas import UserCreate, UserOut, UserUpdate

router = APIRouter(prefix="/users", tags=["Users"])


@router.get("", response_model=list[UserOut])
def get_users(
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
):
    return db.query(User).all()


@router.post("", response_model=UserOut, status_code=status.HTTP_201_CREATED)
def add_user(
    payload: UserCreate,
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
):
    email = payload.email.strip().lower()
    if db.query(User).filter(User.email == email).first():
        raise HTTPException(status_code=400, detail="A user with this email already exists.")

    new_user = User(
        name=payload.name.strip(),
        email=email,
        password_hash=hash_password(payload.password or "password123"),
        role="admin" if payload.role == "admin" else "customer",
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user


@router.put("/{original_email}", response_model=UserOut)
def update_user(
    original_email: str,
    payload: UserUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    target_email = original_email.strip().lower()
    if current_user.role != "admin" and current_user.email != target_email:
        raise HTTPException(status_code=403, detail="Not allowed to edit another user.")

    user = db.query(User).filter(User.email == target_email).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found.")

    new_email = payload.email.strip().lower()
    if new_email != user.email and db.query(User).filter(User.email == new_email).first():
        raise HTTPException(status_code=400, detail="Another user already uses that email.")

    user.name = payload.name.strip()
    user.email = new_email
    if current_user.role == "admin":
        user.role = "admin" if payload.role == "admin" else "customer"
    if payload.password:
        user.password_hash = hash_password(payload.password)

    db.commit()
    db.refresh(user)
    return user


@router.delete("/{email}", status_code=status.HTTP_204_NO_CONTENT)
def delete_user(
    email: str,
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
):
    user = db.query(User).filter(User.email == email.strip().lower()).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found.")

    db.delete(user)
    db.commit()
    return None
