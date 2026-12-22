import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useStore } from "../../context/StoreContext";
import { useToast } from "../../context/ToastContext";
import { formatPrice } from "../../utils/currency";

const EMPTY_USER_FORM = {
  name: "",
  email: "",
  password: "",
  role: "customer",
};

export default function AdminUsersTab({ usersList, refreshUsers }) {
  const { user, addUser, updateUser, deleteUser, resetUsers } = useAuth();
  const { orders } = useStore();
  const { showToast } = useToast();

  const [userForm, setUserForm] = useState(EMPTY_USER_FORM);
  const [editingEmail, setEditingEmail] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const getUserOrderStats = (email) => {
    const userOrders = orders.filter(
      (o) => o.customerEmail.toLowerCase() === email.toLowerCase()
    );
    const totalSpent = userOrders
      .filter((o) => o.status !== "Cancelled")
      .reduce((sum, o) => sum + o.total, 0);
    return { count: userOrders.length, totalSpent, userOrders };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!userForm.name.trim() || !userForm.email.trim()) {
      setError("Name and email are required.");
      return;
    }

    if (editingEmail !== null) {
      const res = await updateUser(editingEmail, userForm);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      showToast(`Updated user ${userForm.name}`);
      setEditingEmail(null);
    } else {
      if (userForm.password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }
      const res = await addUser(userForm);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      showToast(`Added user ${userForm.name}`);
    }

    setUserForm(EMPTY_USER_FORM);
    await refreshUsers();
  };

  const startEdit = (u) => {
    setError("");
    setEditingEmail(u.email);
    setUserForm({
      name: u.name,
      email: u.email,
      password: "",
      role: u.role,
    });
  };

  const cancelEdit = () => {
    setError("");
    setEditingEmail(null);
    setUserForm(EMPTY_USER_FORM);
  };

  const handleDelete = async (email) => {
    await deleteUser(email);
    if (selectedUser?.email === email) setSelectedUser(null);
    await refreshUsers();
    showToast("User deleted", "info");
  };

  const handleReset = async () => {
    await resetUsers();
    await refreshUsers();
    cancelEdit();
    setSelectedUser(null);
    showToast("Reset to default users", "info");
  };

  const filtered = usersList.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
  );

  const selectedStats = selectedUser
    ? getUserOrderStats(selectedUser.email)
    : null;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 h-fit"
        >
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {editingEmail !== null ? "Edit User" : "Add New User"}
          </h2>

          {error && (
            <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs">
              {error}
            </div>
          )}

          <input
            type="text"
            required
            placeholder="Full name"
            value={userForm.name}
            onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-800"
          />

          <input
            type="email"
            required
            placeholder="Email address"
            value={userForm.email}
            onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-800"
          />

          <input
            type="password"
            required={editingEmail === null}
            placeholder={
              editingEmail !== null
                ? "New password (leave blank to keep)"
                : "Password (min 6 chars)"
            }
            value={userForm.password}
            onChange={(e) =>
              setUserForm({ ...userForm, password: e.target.value })
            }
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-800"
          />

          <select
            value={userForm.role}
            onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-800"
          >
            <option value="customer">Customer</option>
            <option value="admin">Admin</option>
          </select>

          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 py-2 bg-slate-900 dark:bg-teal-600 text-white text-sm font-semibold rounded-lg hover:bg-teal-700 transition cursor-pointer"
            >
              {editingEmail !== null ? "Save User" : "Add User"}
            </button>
            {editingEmail !== null && (
              <button
                type="button"
                onClick={cancelEdit}
                className="px-4 py-2 border border-slate-300 dark:border-slate-700 text-sm rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <input
              type="text"
              placeholder="Search users by name, email, or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm w-full sm:w-72 bg-white dark:bg-slate-800"
            />
            <button
              onClick={handleReset}
              className="text-xs font-medium text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-700 px-3 py-2 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              Reset Default Users
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                  <th className="py-2 pr-3">Name</th>
                  <th className="py-2 pr-3">Email</th>
                  <th className="py-2 pr-3">Role</th>
                  <th className="py-2 pr-3">Orders</th>
                  <th className="py-2 pr-3">Spent</th>
                  <th className="py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u) => {
                  const stats = getUserOrderStats(u.email);
                  return (
                    <tr
                      key={u.email}
                      className="border-b border-slate-100 dark:border-slate-800"
                    >
                      <td className="py-3 pr-3 font-medium text-slate-900 dark:text-white">
                        {u.name}
                      </td>
                      <td className="py-3 pr-3 text-slate-600 dark:text-slate-300">
                        {u.email}
                      </td>
                      <td className="py-3 pr-3">
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                            u.role === "admin"
                              ? "bg-teal-100 text-teal-700"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="py-3 pr-3">{stats.count}</td>
                      <td className="py-3 pr-3 font-semibold">
                        {formatPrice(stats.totalSpent)}
                      </td>
                      <td className="py-3 text-right space-x-2 whitespace-nowrap">
                        <button
                          onClick={() => setSelectedUser(u)}
                          className="text-teal-600 hover:underline cursor-pointer"
                        >
                          Details
                        </button>
                        <button
                          onClick={() => startEdit(u)}
                          className="text-indigo-600 hover:underline cursor-pointer"
                        >
                          Edit
                        </button>
                        {u.email === user.email ? (
                          <span className="text-xs text-slate-400">Current</span>
                        ) : (
                          <button
                            onClick={() => handleDelete(u.email)}
                            className="text-rose-600 hover:underline cursor-pointer"
                          >
                            Delete
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Customer Details Panel */}
      {selectedUser && selectedStats && (
        <div className="fade-in bg-white dark:bg-slate-900 rounded-xl border border-teal-200 dark:border-teal-800 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Customer Details: {selectedUser.name}
              </h3>
              <p className="text-sm text-slate-500">
                {selectedUser.email} &bull; Role: {selectedUser.role} &bull;{" "}
                {selectedStats.count} Orders &bull; Total Spent:{" "}
                <strong>{formatPrice(selectedStats.totalSpent)}</strong>
              </p>
            </div>
            <button
              onClick={() => setSelectedUser(null)}
              className="text-sm text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              Close ✕
            </button>
          </div>

          {selectedStats.userOrders.length === 0 ? (
            <p className="text-sm text-slate-500">
              This customer has not placed any orders yet.
            </p>
          ) : (
            <div className="space-y-2">
              {selectedStats.userOrders.map((o) => (
                <div
                  key={o.id}
                  className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 flex flex-wrap items-center justify-between gap-2 text-sm"
                >
                  <div>
                    <span className="font-semibold">{o.id}</span> &bull;{" "}
                    <span className="text-slate-500">{o.createdAt}</span>
                    {o.shippingAddress && (
                      <p className="text-xs text-slate-500">
                        Ship to: {o.shippingAddress}
                        {o.phone ? ` (${o.phone})` : ""}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold">{formatPrice(o.total)}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-teal-100 text-teal-800">
                      {o.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
