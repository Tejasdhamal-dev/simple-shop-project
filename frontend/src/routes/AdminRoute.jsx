import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminRoute({ children }) {
  const { user } = useAuth();

  if (!user || user.role !== "admin") {
    return (
      <div className="fade-in max-w-md mx-auto bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4">
        <h1 className="text-2xl font-bold text-rose-600">Admin Access Only</h1>
        <p className="text-sm text-slate-600">
          Please log in with an admin account (e.g.{" "}
          <code className="font-mono">admin@simpleshop.local</code>) to access
          the dashboard.
        </p>
        <div className="flex justify-center gap-3">
          <Link
            to="/login"
            className="px-5 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition"
          >
            Go to Login
          </Link>
          <Link
            to="/"
            className="px-5 py-2.5 border border-slate-300 text-slate-700 font-semibold rounded-lg hover:bg-slate-100 transition"
          >
            Home
          </Link>
        </div>
      </div>
    );
  }

  return children;
}
