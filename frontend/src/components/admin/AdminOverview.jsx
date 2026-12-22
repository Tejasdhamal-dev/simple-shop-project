import { useStore } from "../../context/StoreContext";
import { formatPrice } from "../../utils/currency";

export default function AdminOverview() {
  const { products, orders, messages, reviews } = useStore();

  const totalRevenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.total, 0);
  const lowStockProducts = products.filter((p) => p.stock <= 10);
  const unreadMessages = messages.filter((m) => !m.read).length;

  // Group products by category for inventory breakdown
  const categoryStats = Object.values(
    products.reduce((acc, p) => {
      if (!acc[p.category]) {
        acc[p.category] = { category: p.category, count: 0, stock: 0 };
      }
      acc[p.category].count += 1;
      acc[p.category].stock += p.stock;
      return acc;
    }, {})
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-xs font-semibold uppercase text-slate-500">Total Revenue</p>
          <p className="mt-2 text-2xl font-bold text-emerald-600">
            {formatPrice(totalRevenue)}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-xs font-semibold uppercase text-slate-500">Total Orders</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{orders.length}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-xs font-semibold uppercase text-slate-500">Products</p>
          <p className="mt-2 text-2xl font-bold text-teal-600">{products.length}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-xs font-semibold uppercase text-slate-500">Low Stock (&le; 10)</p>
          <p className="mt-2 text-2xl font-bold text-amber-600">
            {lowStockProducts.length}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <p className="text-xs font-semibold uppercase text-slate-500">Unread / Reviews</p>
          <p className="mt-2 text-2xl font-bold text-rose-600">
            {unreadMessages} <span className="text-sm text-slate-400">/ {reviews.length}</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            Recent Orders
          </h2>
          {orders.length === 0 ? (
            <p className="text-sm text-slate-500">No orders yet.</p>
          ) : (
            <div className="space-y-3">
              {orders.slice(0, 5).map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between text-sm border-b border-slate-100 dark:border-slate-800 pb-2 last:border-none"
                >
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {order.id} &bull; {order.customerName}
                    </p>
                    <p className="text-xs text-slate-500">{order.createdAt}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-900 dark:text-white">
                      {formatPrice(order.total)}
                    </p>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-teal-50 text-teal-700">
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            Low Stock Alerts
          </h2>
          {lowStockProducts.length === 0 ? (
            <p className="text-sm text-slate-500">All products are well stocked.</p>
          ) : (
            <div className="space-y-3">
              {lowStockProducts.slice(0, 6).map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between text-sm border-b border-slate-100 dark:border-slate-800 pb-2 last:border-none"
                >
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    {p.name}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
                    {p.stock} left
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            Category Inventory
          </h2>
          <div className="space-y-3">
            {categoryStats.map((cat) => (
              <div
                key={cat.category}
                className="flex items-center justify-between text-sm border-b border-slate-100 dark:border-slate-800 pb-2 last:border-none"
              >
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {cat.category}
                </span>
                <span className="text-xs text-slate-500">
                  {cat.count} products &bull; {cat.stock} units
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
