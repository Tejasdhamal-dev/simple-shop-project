from datetime import datetime, timedelta
import random

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.auth import get_current_user, require_admin
from app.database import get_db
from app.models import Order, Product, User
from app.schemas import OrderCreate, OrderOut, OrderStatusUpdate

router = APIRouter(prefix="/orders", tags=["Orders"])


@router.get("", response_model=list[OrderOut])
def get_orders(db: Session = Depends(get_db)):
    return db.query(Order).all()


@router.post("", response_model=OrderOut, status_code=status.HTTP_201_CREATED)
def create_order(payload: OrderCreate, db: Session = Depends(get_db)):
    for item in payload.items:
        product = db.query(Product).filter(Product.id == item.id).first()
        if product:
            product.stock = max(0, product.stock - item.qty)

    est_date = (datetime.now() + timedelta(days=4)).strftime("%Y-%m-%d")

    new_order = Order(
        id=f"ORD-{random.randint(1000, 9999)}",
        customerName=payload.customerName or "Guest Customer",
        customerEmail=payload.customerEmail or "guest@simpleshop.local",
        items=[item.model_dump() for item in payload.items],
        discount=round(payload.discount),
        promoCode=payload.promoCode,
        total=round(payload.total),
        paymentMethod=payload.paymentMethod,
        paymentStatus=payload.paymentStatus,
        paymentDetails=payload.paymentDetails,
        transactionId=payload.transactionId,
        shippingAddress=payload.shippingAddress,
        phone=payload.phone,
        status="Pending",
        trackingNumber="",
        shippingCarrier="",
        estimatedDelivery=est_date,
        createdAt=datetime.now().strftime("%Y-%m-%d %H:%M"),
    )
    db.add(new_order)
    db.commit()
    db.refresh(new_order)
    return new_order


@router.patch("/{order_id}", response_model=OrderOut)
def update_order_status(
    order_id: str,
    payload: OrderStatusUpdate,
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
):
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    order.status = payload.status
    # Auto-assign tracking number when shipped
    if payload.status == "Shipped" and not order.trackingNumber:
        order.trackingNumber = f"TRK-{random.randint(100000, 999999)}"
        order.shippingCarrier = "BlueDart Express"

    db.commit()
    db.refresh(order)
    return order


@router.post("/{order_id}/cancel", response_model=OrderOut)
def cancel_order(
    order_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    if (
        current_user.role != "admin"
        and order.customerEmail.lower() != current_user.email.lower()
    ):
        raise HTTPException(status_code=403, detail="Not allowed to cancel this order")

    if order.status in ("Shipped", "Delivered", "Cancelled"):
        raise HTTPException(
            status_code=400,
            detail=f"Cannot cancel an order that is already {order.status}.",
        )

    # Restore product stock when an order is cancelled
    for item in order.items or []:
        product = db.query(Product).filter(Product.id == item["id"]).first()
        if product:
            product.stock += item["qty"]

    order.status = "Cancelled"
    db.commit()
    db.refresh(order)
    return order


@router.delete("/{order_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_order(
    order_id: str,
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
):
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    db.delete(order)
    db.commit()
    return None
