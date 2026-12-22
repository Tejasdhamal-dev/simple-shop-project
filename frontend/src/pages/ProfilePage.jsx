import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useStore } from "../context/StoreContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { formatPrice } from "../utils/currency";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const { orders } = useStore();
  const { wishlistCount } = useCart();
  const { showToast } = useToast();

  const [name, setName] = useState(user?.name || "");
  const [newPassword, setNewPassword] = useState("");

  if (!user) {
    return (
      <Card padding="p-8" className="fade-in max-w-md mx-auto text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Sign In Required
        </h1>
        <p className="text-sm text-slate-500">
          Please log in to view and manage your profile.
        </p>
        <Button to="/login">Go to Login</Button>
      </Card>
    );
  }

  const myOrders = orders.filter(
    (o) => o.customerEmail.toLowerCase() === user.email.toLowerCase()
  );
  const totalSpent = myOrders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.total, 0);

  const handleSave = async (e) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      showToast("Name must be at least 2 characters", "error");
      return;
    }
    if (newPassword && newPassword.length < 6) {
      showToast("New password must be at least 6 characters", "error");
      return;
    }

    const res = await updateUser(user.email, {
      name,
      email: user.email,
      password: newPassword || undefined,
      role: user.role,
    });

    if (!res.ok) {
      showToast(res.error, "error");
      return;
    }
    setNewPassword("");
    showToast("Profile updated successfully!");
  };

  return (
    <div className="fade-in max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        My Profile
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="space-y-4 h-fit">
          <div>
            <p className="text-xs uppercase font-semibold text-slate-500">
              Account Summary
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
              {user.name}
            </h2>
            <p className="text-sm text-slate-500">{user.email}</p>
            <div className="mt-2">
              <Badge variant={user.role === "admin" ? "emerald" : "slate"}>
                {user.role}
              </Badge>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Orders Placed</span>
              <span className="font-bold">{myOrders.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Total Spent</span>
              <span className="font-bold text-teal-600">
                {formatPrice(totalSpent)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Wishlist Items</span>
              <span className="font-bold">{wishlistCount}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <Button to="/orders" variant="outline" size="sm" fullWidth>
              View My Orders
            </Button>
            <Button to="/wishlist" variant="outline" size="sm" fullWidth>
              View Wishlist
            </Button>
          </div>
        </Card>

        <Card className="md:col-span-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            Edit Profile &amp; Password
          </h2>
          <form onSubmit={handleSave} className="space-y-4">
            <Input
              label="Full Name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              label="Email (cannot be changed)"
              type="email"
              disabled
              value={user.email}
              className="opacity-60 cursor-not-allowed"
            />
            <Input
              label="New Password (optional)"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Leave blank to keep current password"
            />
            <Button type="submit">Save Changes</Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
