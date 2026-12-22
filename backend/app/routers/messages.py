from datetime import datetime
import random

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.auth import require_admin
from app.database import get_db
from app.models import Message, User
from app.schemas import MessageCreate, MessageOut

router = APIRouter(prefix="/messages", tags=["Messages"])


@router.get("", response_model=list[MessageOut])
def get_messages(
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
):
    return db.query(Message).all()


@router.post("", response_model=MessageOut, status_code=status.HTTP_201_CREATED)
def create_message(payload: MessageCreate, db: Session = Depends(get_db)):
    new_message = Message(
        id=f"MSG-{random.randint(100, 999)}",
        name=payload.name.strip(),
        email=payload.email.strip(),
        message=payload.message.strip(),
        read=False,
        createdAt=datetime.now().strftime("%Y-%m-%d %H:%M"),
    )
    db.add(new_message)
    db.commit()
    db.refresh(new_message)
    return new_message


@router.patch("/{msg_id}/toggle-read", response_model=MessageOut)
def toggle_message_read(
    msg_id: str,
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
):
    msg = db.query(Message).filter(Message.id == msg_id).first()
    if not msg:
        raise HTTPException(status_code=404, detail="Message not found")

    msg.read = not msg.read
    db.commit()
    db.refresh(msg)
    return msg


@router.delete("/{msg_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_message(
    msg_id: str,
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
):
    msg = db.query(Message).filter(Message.id == msg_id).first()
    if not msg:
        raise HTTPException(status_code=404, detail="Message not found")

    db.delete(msg)
    db.commit()
    return None
