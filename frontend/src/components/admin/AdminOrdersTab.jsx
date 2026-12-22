import { useState } from "react";
import { useStore } from "../../context/StoreContext";
import { useToast } from "../../context/ToastContext";
import { formatPrice } from "../../utils/currency";
import { ORDER_STATUSES } from "../../utils/constants";

export default function AdminOrdersTab() {
  const { orders, updateOrderStatus, deleteOrder } = useStore();
  const { showToast } = useToast();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredOrders = orders.filter((o) => {
    const matchesStatus = statusFilter === "All" || o.status === statusFilter;
    const query = search.toLowerCase();
    const matchesSearch =
      o.id.toLowerCase().includes(query) ||
      o.customerName.toLowerCase().includes(query) ||
      o.customerEmail.toLowerCase().includes(query) ||
      (o.phone && o.phone.includes(query));
    return matchesStatus && matchesSearch;
  });

  const exportCsv = () => {
    const headers = [
      "Order ID",
      "Customer",
      "Email",
      "Phone",
      "Address",
      "Payment",
      "Total (INR)",
      "Status",
      "Date",
    ];
    const rows = filteredOrders.map((o) => [
      o.id,
      `"${o.customerName}"`,
      o.customerEmail,
      o.phone || "-",
      `"${o.shippingAddress || "-"}"`,
      o.paymentMethod || "Cash on Delivery",
      o.total,
      o.status,
      `"${o.createdAt}"`,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "simpleshop-orders.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Orders exported to CSV");
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Customer Orders ({filteredOrders.length})
        </h2>

        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Search ID, name, email, phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-800"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-800"
          >
            <option value="All">All Statuses</option>
            {ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <button
            onClick={exportCsv}
            className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            Export CSV
          </button>
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <p className="text-sm text-slate-500">No matching orders found.</p>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-start md:justify-between gap-4"
            >
              <div className="space-y-1">
                <p className="font-bold text-slate-900 dark:text-white">
                  {order.id} &mdash; {order.customerName}
                </p>
                <p className="text-xs text-slate-500">
                  {order.customerEmail}
                  {order.phone ? ` • ${order.phone}` : ""} &bull;{" "}
                  {order.createdAt}
                </p>
                {order.shippingAddress && (
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    <strong>Address:</strong> {order.shippingAddress} &bull;{" "}
                    <strong>Payment:</strong>{" "}
                    {order.paymentMethod || "Cash on Delivery"}{" "}
                    {order.paymentStatus ? `(${order.paymentStatus})` : ""}
                    {order.transactionId ? ` • ${order.transactionId}` : ""}
                  </p>
                )}
                <p className="pt-1 text-sm text-slate-700 dark:text-slate-300">
                  {order.items.map((i) => `${i.name} (x${i.qty})`).join(", ")}
                </p>
                {order.discount > 0 && (
                  <p className="text-xs text-emerald-600 font-medium">
                    Promo {order.promoCode}: -{formatPrice(order.discount)}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <span className="font-bold text-slate-900 dark:text-white">
                  {formatPrice(order.total)}
                </span>
                <select
                  value={order.status}
                  onChange={(e) => {
                    updateOrderStatus(order.id, e.target.value);
                    showToast(`Order ${order.id} marked ${e.target.value}`);
                  }}
                  className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-800"
                >
                  {ORDER_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => {
                    deleteOrder(order.id);
                    showToast(`Deleted order ${order.id}`, "info");
                  }}
                  className="text-sm text-rose-600 hover:underline cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
