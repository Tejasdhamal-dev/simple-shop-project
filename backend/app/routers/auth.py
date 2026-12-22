from datetime import datetime, timedelta
import random

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.auth import create_access_token, hash_password, verify_password
from app.database import get_db
from app.models import OtpCode, User
from app.schemas import (
    AuthResponse,
    LoginRequest,
    ResetPasswordRequest,
    SendOtpRequest,
    SignupRequest,
    VerifyOtpRequest,
)

router = APIRouter(prefix="/auth", tags=["Auth"])


@router.post("/login", response_model=AuthResponse)
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    email = payload.email.strip().lower()
    user = db.query(User).filter(User.email == email).first()

    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
        )

    token = create_access_token(email=user.email, role=user.role)
    return {"access_token": token, "token_type": "bearer", "user": user}


@router.post("/signup", response_model=AuthResponse, status_code=status.HTTP_201_CREATED)
def signup(payload: SignupRequest, db: Session = Depends(get_db)):
    email = payload.email.strip().lower()
    if db.query(User).filter(User.email == email).first():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An account with this email already exists.",
        )

    new_user = User(
        name=payload.name.strip(),
        email=email,
        password_hash=hash_password(payload.password),
        role="customer",
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    token = create_access_token(email=new_user.email, role=new_user.role)
    return {"access_token": token, "token_type": "bearer", "user": new_user}


@router.post("/send-otp")
def send_otp(payload: SendOtpRequest, db: Session = Depends(get_db)):
    email = payload.email.strip().lower()
    user = db.query(User).filter(User.email == email).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No account found with this email address.",
        )

    # Mark older unused OTPs for this email as used
    db.query(OtpCode).filter(OtpCode.email == email, OtpCode.used == False).update(
        {"used": True}
    )

    code = str(random.randint(100000, 999999))
    otp_record = OtpCode(
        email=email,
        code=code,
        purpose="password_reset",
        expires_at=datetime.utcnow() + timedelta(minutes=5),
        used=False,
    )
    db.add(otp_record)
    db.commit()

    # In production, send `code` via SMTP/SMS here instead of returning `demo_otp`
    return {
        "ok": True,
        "message": "OTP generated (expires in 5 minutes).",
        "demo_otp": code,
    }


@router.post("/verify-otp")
def verify_otp(payload: VerifyOtpRequest, db: Session = Depends(get_db)):
    email = payload.email.strip().lower()
    otp = (
        db.query(OtpCode)
        .filter(
            OtpCode.email == email,
            OtpCode.code == payload.code.strip(),
            OtpCode.used == False,
        )
        .order_by(OtpCode.id.desc())
        .first()
    )
    if not otp:
        raise HTTPException(status_code=400, detail="Invalid OTP code.")
    if otp.expires_at < datetime.utcnow():
        raise HTTPException(status_code=400, detail="OTP code has expired.")

    return {"ok": True}


@router.post("/reset-password")
def reset_password(payload: ResetPasswordRequest, db: Session = Depends(get_db)):
    email = payload.email.strip().lower()
    user = db.query(User).filter(User.email == email).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No account found with that email.",
        )

    if payload.otp:
        otp = (
            db.query(OtpCode)
            .filter(
                OtpCode.email == email,
                OtpCode.code == payload.otp.strip(),
                OtpCode.used == False,
            )
            .order_by(OtpCode.id.desc())
            .first()
        )
        if not otp or otp.expires_at < datetime.utcnow():
            raise HTTPException(status_code=400, detail="Invalid or expired OTP.")
        otp.used = True

    user.password_hash = hash_password(payload.new_password)
    db.commit()
    return {"ok": True}
