import { useAuth } from "../context/AuthContext";
import { useStore } from "../context/StoreContext";
import { useToast } from "../context/ToastContext";
import { formatPrice } from "../utils/currency";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import { ORDER_STATUS_BADGE } from "../utils/constants";

export default function OrdersPage() {
  const { user } = useAuth();
  const { orders, cancelOrder } = useStore();
  const { showToast } = useToast();

  if (!user) {
    return (
      <Card padding="p-8" className="fade-in max-w-md mx-auto text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">Sign In Required</h1>
        <p className="text-sm text-slate-500">
          Please log in to view your order history and tracking status.
        </p>
        <Button to="/login">Go to Login</Button>
      </Card>
    );
  }

  const myOrders = orders.filter(
    (o) => o.customerEmail.toLowerCase() === user.email.toLowerCase()
  );

  return (
    <div className="fade-in space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            My Orders
          </h1>
          <p className="text-sm text-slate-500">
            Track your past purchases and delivery status
          </p>
        </div>
        <Button to="/shop" variant="outline" size="sm">
          Shop More
        </Button>
      </div>

      {myOrders.length === 0 ? (
        <Card padding="p-8" className="text-center space-y-4">
          <p className="text-slate-500">You have not placed any orders yet.</p>
          <Button to="/shop">Start Shopping</Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {myOrders.map((order) => (
            <Card key={order.id} className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <span className="font-bold text-slate-900">{order.id}</span>
                  <span className="ml-2 text-xs text-slate-500">
                    {order.createdAt}
                  </span>
                </div>
                <Badge variant={ORDER_STATUS_BADGE[order.status] || "slate"}>
                  {order.status}
                </Badge>
              </div>

              <div className="space-y-1 text-sm text-slate-600">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <span>
                      {item.name} &times; {item.qty}
                    </span>
                    <span className="font-medium">
                      {formatPrice(item.price * item.qty)}
                    </span>
                  </div>
                ))}
              </div>

              {order.shippingAddress && (
                <p className="text-xs text-slate-500 pt-1">
                  Delivering to: {order.shippingAddress} &bull; Payment:{" "}
                  {order.paymentMethod || "Cash on Delivery"}{" "}
                  {order.paymentStatus ? `(${order.paymentStatus})` : ""}
                  {order.transactionId ? ` • ${order.transactionId}` : ""}
                </p>
              )}

              {(order.trackingNumber || order.estimatedDelivery) && (
                <p className="text-xs text-teal-700 dark:text-teal-400">
                  {order.shippingCarrier ? `${order.shippingCarrier} • ` : ""}
                  {order.trackingNumber ? `Tracking: ${order.trackingNumber} • ` : ""}
                  {order.estimatedDelivery ? `Est. Delivery: ${order.estimatedDelivery}` : ""}
                </p>
              )}

              <div className="pt-2 border-t border-slate-100 flex justify-between items-center font-bold text-slate-900">
                <span>Total Paid</span>
                <div className="flex items-center gap-3">
                  {(order.status === "Pending" || order.status === "Processing") && (
                    <button
                      onClick={async () => {
                        try {
                          await cancelOrder(order.id);
                          showToast(`Order ${order.id} cancelled`, "info");
                        } catch (err) {
                          showToast(err.message || "Could not cancel order", "error");
                        }
                      }}
                      className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                    >
                      Cancel Order
                    </button>
                  )}
                  <span className="text-teal-700">{formatPrice(order.total)}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
