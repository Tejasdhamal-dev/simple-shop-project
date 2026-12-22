from pydantic import BaseModel, ConfigDict, Field


# =========================================================================
# PRODUCT SCHEMAS
# =========================================================================
class ProductBase(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    price: float = Field(gt=0)
    category: str = "General"
    rating: float = Field(default=4.5, ge=0, le=5)
    stock: int = Field(default=0, ge=0)
    image: str = ""
    description: str = ""
    features: list[str] = []


class ProductCreate(ProductBase):
    pass


class ProductUpdate(ProductBase):
    pass


class ProductOut(ProductBase):
    id: int
    model_config = ConfigDict(from_attributes=True)


# =========================================================================
# AUTH, OTP & USER SCHEMAS
# =========================================================================
class UserOut(BaseModel):
    name: str
    email: str
    role: str
    model_config = ConfigDict(from_attributes=True)


class LoginRequest(BaseModel):
    email: str
    password: str


class SignupRequest(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: str
    password: str = Field(min_length=6)


class SendOtpRequest(BaseModel):
    email: str


class VerifyOtpRequest(BaseModel):
    email: str
    code: str


class ResetPasswordRequest(BaseModel):
    email: str
    new_password: str = Field(min_length=6)
    otp: str | None = None


class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


class UserCreate(BaseModel):
    name: str
    email: str
    password: str = "password123"
    role: str = "customer"


class UserUpdate(BaseModel):
    name: str
    email: str
    password: str | None = None
    role: str = "customer"


# =========================================================================
# ORDER SCHEMAS
# =========================================================================
class OrderItem(BaseModel):
    id: int
    name: str
    price: float
    qty: int = Field(ge=1)


class OrderCreate(BaseModel):
    customerName: str = "Guest Customer"
    customerEmail: str = "guest@simpleshop.local"
    items: list[OrderItem] = Field(min_length=1)
    total: float = Field(ge=0)
    discount: float = 0
    promoCode: str = ""
    paymentMethod: str = "Cash on Delivery"
    paymentStatus: str = "Pending (COD)"
    paymentDetails: str = ""
    transactionId: str = ""
    shippingAddress: str = ""
    phone: str = ""


class OrderStatusUpdate(BaseModel):
    status: str


class OrderOut(BaseModel):
    id: str
    customerName: str
    customerEmail: str
    items: list[OrderItem]
    discount: int
    promoCode: str
    total: int
    paymentMethod: str
    paymentStatus: str
    paymentDetails: str
    transactionId: str
    shippingAddress: str
    phone: str
    status: str
    trackingNumber: str = ""
    shippingCarrier: str = ""
    estimatedDelivery: str = ""
    createdAt: str
    model_config = ConfigDict(from_attributes=True)


# =========================================================================
# MESSAGE SCHEMAS
# =========================================================================
class MessageCreate(BaseModel):
    name: str = Field(min_length=1)
    email: str
    message: str = Field(min_length=1)


class MessageOut(BaseModel):
    id: str
    name: str
    email: str
    message: str
    read: bool
    createdAt: str
    model_config = ConfigDict(from_attributes=True)


# =========================================================================
# REVIEW SCHEMAS
# =========================================================================
class ReviewCreate(BaseModel):
    product_id: int
    rating: int = Field(ge=1, le=5)
    comment: str = Field(min_length=1)
    userName: str = "Customer"


class ReviewOut(BaseModel):
    id: str
    productId: int
    userName: str
    rating: int
    comment: str
    createdAt: str
    model_config = ConfigDict(from_attributes=True)
