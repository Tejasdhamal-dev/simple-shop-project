import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useStore } from "../context/StoreContext";
import AdminOverview from "../components/admin/AdminOverview";
import AdminProductsTab from "../components/admin/AdminProductsTab";
import AdminOrdersTab from "../components/admin/AdminOrdersTab";
import AdminUsersTab from "../components/admin/AdminUsersTab";
import AdminMessagesTab from "../components/admin/AdminMessagesTab";
import AdminReviewsTab from "../components/admin/AdminReviewsTab";

export default function AdminDashboardPage() {
  const { getAllUsers } = useAuth();
  const { products, orders, messages, reviews } = useStore();

  const [activeTab, setActiveTab] = useState("overview");
  const [usersList, setUsersList] = useState([]);

  const unreadMessages = messages.filter((m) => !m.read).length;

  const refreshUsers = async () => {
    try {
      const users = await getAllUsers();
      setUsersList(users);
    } catch {
      setUsersList([]);
    }
  };

  useEffect(() => {
    refreshUsers();
  }, []);

  const tabClass = (tab) =>
    `px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
      activeTab === tab
        ? "bg-slate-900 dark:bg-teal-600 text-white"
        : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100"
    }`;

  return (
    <div className="fade-in space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Admin Dashboard
          </h1>
          <p className="text-sm text-slate-500">
            Manage products, orders, customer details, reviews, and messages.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 overflow-x-auto pb-1">
          <button onClick={() => setActiveTab("overview")} className={tabClass("overview")}>
            Overview
          </button>
          <button onClick={() => setActiveTab("products")} className={tabClass("products")}>
            Products ({products.length})
          </button>
          <button onClick={() => setActiveTab("orders")} className={tabClass("orders")}>
            Orders ({orders.length})
          </button>
          <button
            onClick={() => {
              refreshUsers();
              setActiveTab("users");
            }}
            className={tabClass("users")}
          >
            Users ({usersList.length})
          </button>
          <button onClick={() => setActiveTab("reviews")} className={tabClass("reviews")}>
            Reviews ({reviews.length})
          </button>
          <button onClick={() => setActiveTab("messages")} className={tabClass("messages")}>
            Messages ({messages.length})
            {unreadMessages > 0 && (
              <span className="ml-1.5 px-1.5 py-0.5 text-xs rounded-full bg-rose-500 text-white">
                {unreadMessages}
              </span>
            )}
          </button>
        </div>
      </div>

      {activeTab === "overview" && <AdminOverview />}
      {activeTab === "products" && <AdminProductsTab />}
      {activeTab === "orders" && <AdminOrdersTab />}
      {activeTab === "users" && (
        <AdminUsersTab usersList={usersList} refreshUsers={refreshUsers} />
      )}
      {activeTab === "reviews" && <AdminReviewsTab />}
      {activeTab === "messages" && <AdminMessagesTab />}
    </div>
  );
}
