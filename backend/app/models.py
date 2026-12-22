from sqlalchemy import Boolean, Column, DateTime, Float, Integer, JSON, String, Text
from app.database import Base


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), nullable=False)
    price = Column(Float, nullable=False)
    category = Column(String(60), default="General")
    rating = Column(Float, default=4.5)
    stock = Column(Integer, default=0)
    image = Column(String(500), default="")
    description = Column(Text, default="")
    features = Column(JSON, default=list)


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), nullable=False)
    email = Column(String(150), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    role = Column(String(20), default="customer")


class OtpCode(Base):
    __tablename__ = "otp_codes"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(150), index=True, nullable=False)
    code = Column(String(10), nullable=False)
    purpose = Column(String(40), default="password_reset")
    expires_at = Column(DateTime, nullable=False)
    used = Column(Boolean, default=False)


class Order(Base):
    __tablename__ = "orders"

    id = Column(String(30), primary_key=True, index=True)
    customerName = Column(String(120), default="Guest Customer")
    customerEmail = Column(String(150), default="guest@simpleshop.local")
    items = Column(JSON, default=list)
    discount = Column(Integer, default=0)
    promoCode = Column(String(50), default="")
    total = Column(Integer, nullable=False)
    paymentMethod = Column(String(60), default="Cash on Delivery")
    paymentStatus = Column(String(60), default="Pending (COD)")
    paymentDetails = Column(String(200), default="")
    transactionId = Column(String(100), default="")
    shippingAddress = Column(Text, default="")
    phone = Column(String(30), default="")
    status = Column(String(30), default="Pending")
    trackingNumber = Column(String(60), default="")
    shippingCarrier = Column(String(60), default="")
    estimatedDelivery = Column(String(60), default="")
    createdAt = Column(String(60), nullable=False)


class Message(Base):
    __tablename__ = "messages"

    id = Column(String(30), primary_key=True, index=True)
    name = Column(String(120), nullable=False)
    email = Column(String(150), nullable=False)
    message = Column(Text, nullable=False)
    read = Column(Boolean, default=False)
    createdAt = Column(String(60), nullable=False)


class Review(Base):
    __tablename__ = "reviews"

    id = Column(String(30), primary_key=True, index=True)
    productId = Column(Integer, nullable=False, index=True)
    userName = Column(String(120), default="Customer")
    rating = Column(Integer, nullable=False)
    comment = Column(Text, nullable=False)
    createdAt = Column(String(60), nullable=False)
