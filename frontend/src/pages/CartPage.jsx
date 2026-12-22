import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useStore } from "../context/StoreContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { apiRequest } from "../services/apiClient";
import { formatPrice } from "../utils/currency";
import { PROMO_CODES } from "../utils/constants";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import PaymentOptions from "../components/checkout/PaymentOptions";

export default function CartPage() {
  const { cart, cartTotal, updateQty, removeFromCart, clearCart } = useCart();
  const { placeOrder } = useStore();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState("");
  const [placedOrder, setPlacedOrder] = useState(null);
  const [processing, setProcessing] = useState(false);

  const [checkoutForm, setCheckoutForm] = useState({
    name: user?.name || "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [paymentData, setPaymentData] = useState({
    upiApp: "GPay",
    upiId: "",
    cardNumber: "",
    cardName: "",
    cardExpiry: "",
    cardCvv: "",
    bank: "State Bank of India (SBI)",
  });

  // Calculate discount using shared PROMO_CODES map
  const discount = PROMO_CODES[appliedPromo]
    ? PROMO_CODES[appliedPromo](cartTotal)
    : 0;
  const finalTotal = Math.max(0, cartTotal - discount);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      showToast(`Promo code ${code} applied!`);
    } else {
      showToast("Invalid code. Try WELCOME10 or SAVE100", "error");
    }
  };

  const validatePayment = () => {
    if (paymentMethod === "UPI" && !paymentData.upiId.includes("@")) {
      showToast("Please enter a valid UPI ID (e.g. name@okaxis)", "error");
      return false;
    }
    if (paymentMethod === "Card") {
      const digits = paymentData.cardNumber.replace(/\s/g, "");
      if (digits.length < 16) {
        showToast("Please enter a valid 16-digit card number", "error");
        return false;
      }
      if (paymentData.cardCvv.length < 3) {
        showToast("Please enter a valid CVV", "error");
        return false;
      }
    }
    return true;
  };

  const getPaymentSummary = () => {
    if (paymentMethod === "UPI") return `${paymentData.upiApp} (${paymentData.upiId})`;
    if (paymentMethod === "Card") {
      const last4 = paymentData.cardNumber.replace(/\s/g, "").slice(-4);
      return `Card ending •••• ${last4}`;
    }
    if (paymentMethod === "Net Banking") return paymentData.bank;
    return "Pay at doorstep";
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    if (!validatePayment()) return;

    setProcessing(true);
    const delay = paymentMethod === "Cash on Delivery" ? 200 : 800;

    setTimeout(async () => {
      try {
        const fullAddress = `${checkoutForm.address}, ${checkoutForm.city} - ${checkoutForm.pincode}`;
        const isOnline = paymentMethod !== "Cash on Delivery";
        const order = await placeOrder({
          customerName: checkoutForm.name || user?.name || "Guest Customer",
          customerEmail: user?.email || "guest@simpleshop.local",
          items: cart,
          total: finalTotal,
          discount,
          promoCode: appliedPromo,
          paymentMethod,
          paymentStatus: isOnline ? "Paid" : "Pending (COD)",
          paymentDetails: getPaymentSummary(),
          transactionId: isOnline
            ? `TXN-${Math.floor(100000 + Math.random() * 900000)}`
            : "COD-ON-DELIVERY",
          shippingAddress: fullAddress,
          phone: checkoutForm.phone,
        });

        setPlacedOrder(order);
        clearCart();
        showToast(`Order ${order.id} placed successfully!`);
      } catch (err) {
        showToast(err.message || "Failed to place order", "error");
      } finally {
        setProcessing(false);
      }
    }, delay);
  };

  if (placedOrder) {
    return (
      <Card padding="p-8" className="fade-in text-center max-w-lg mx-auto space-y-4">
        <div className="w-12 h-12 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl font-bold">
          ✓
        </div>
        <h2 className="text-2xl font-bold text-emerald-600">Order Confirmed!</h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Order <strong className="font-mono">{placedOrder.id}</strong> has been
          placed.
        </p>

        <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 text-left text-xs space-y-1.5 text-slate-600 dark:text-slate-300">
          <p>
            <strong>Payment Method:</strong> {placedOrder.paymentMethod} (
            {placedOrder.paymentDetails})
          </p>
          <p>
            <strong>Payment Status:</strong>{" "}
            <span className="text-emerald-600 font-semibold">
              {placedOrder.paymentStatus}
            </span>
          </p>
          <p>
            <strong>Transaction ID:</strong>{" "}
            <span className="font-mono">{placedOrder.transactionId}</span>
          </p>
          <p>
            <strong>Total Amount:</strong> {formatPrice(placedOrder.total)}
          </p>
        </div>

        <div className="flex justify-center gap-3 pt-2">
          {user && (
            <Button to="/orders" variant="secondary">
              View My Orders
            </Button>
          )}
          <Button to="/shop" variant="outline">
            Continue Shopping
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="fade-in space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        Your Shopping Cart
      </h1>

      {cart.length === 0 ? (
        <Card padding="p-8" className="text-center space-y-4">
          <p className="text-slate-500">Your cart is empty.</p>
          <Button to="/shop">Go to Shop</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <Card
                key={item.id}
                padding="p-4"
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      {item.name}
                    </h3>
                    <p className="text-sm text-slate-500">
                      {formatPrice(item.price)} each
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    className="w-8 h-8 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="font-medium w-6 text-center">{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    className="w-8 h-8 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    +
                  </button>
                  <button
                    onClick={() => {
                      removeFromCart(item.id);
                      showToast("Item removed from cart", "info");
                    }}
                    className="ml-2 text-sm text-rose-600 hover:underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </Card>
            ))}
          </div>

          <Card className="h-fit space-y-5">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Order Summary
            </h2>

            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Promo: WELCOME10 or SAVE100"
                className="flex-1 px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-lg text-xs bg-white dark:bg-slate-800"
              />
              <Button type="submit" size="sm" variant="outline">
                Apply
              </Button>
            </form>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>Subtotal</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>Discount ({appliedPromo})</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <hr className="border-slate-200 dark:border-slate-700" />
              <div className="flex justify-between text-lg font-bold text-slate-900 dark:text-white">
                <span>Total</span>
                <span>{formatPrice(finalTotal)}</span>
              </div>
            </div>

            <form
              onSubmit={handleCheckout}
              className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800"
            >
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Shipping Details
              </h3>
              <Input
                required
                placeholder="Full Name"
                value={checkoutForm.name}
                onChange={(e) =>
                  setCheckoutForm({ ...checkoutForm, name: e.target.value })
                }
              />
              <Input
                required
                type="tel"
                placeholder="Phone Number"
                value={checkoutForm.phone}
                onChange={(e) =>
                  setCheckoutForm({ ...checkoutForm, phone: e.target.value })
                }
              />
              <Input
                required
                placeholder="Street Address"
                value={checkoutForm.address}
                onChange={(e) =>
                  setCheckoutForm({ ...checkoutForm, address: e.target.value })
                }
              />
              <div className="grid grid-cols-2 gap-2">
                <Input
                  required
                  placeholder="City"
                  value={checkoutForm.city}
                  onChange={(e) =>
                    setCheckoutForm({ ...checkoutForm, city: e.target.value })
                  }
                />
                <Input
                  required
                  placeholder="Pincode (6 digits)"
                  value={checkoutForm.pincode}
                  onChange={async (e) => {
                    const val = e.target.value;
                    setCheckoutForm((prev) => ({ ...prev, pincode: val }));
                    if (/^\d{6}$/.test(val)) {
                      try {
                        const info = await apiRequest(`/external/pincode/${val}`);
                        if (info?.city) {
                          setCheckoutForm((prev) => ({ ...prev, city: info.city }));
                          showToast(`Detected city: ${info.city}, ${info.state}`, "info");
                        }
                      } catch {
                        // Ignore lookup failure so user can still type city manually
                      }
                    }
                  }}
                />
              </div>

              <PaymentOptions
                paymentMethod={paymentMethod}
                setPaymentMethod={setPaymentMethod}
                paymentData={paymentData}
                setPaymentData={setPaymentData}
              />

              <Button type="submit" fullWidth disabled={processing}>
                {processing
                  ? "Processing Payment..."
                  : paymentMethod === "Cash on Delivery"
                  ? `Place Order (${formatPrice(finalTotal)})`
                  : `Pay ${formatPrice(finalTotal)} & Place Order`}
              </Button>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}
