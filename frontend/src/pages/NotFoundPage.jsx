import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="fade-in text-center py-12">
      <h2 className="text-2xl font-bold text-slate-900">404 - Page Not Found</h2>
      <p className="mt-2 text-sm text-slate-500">
        The page you are looking for does not exist.
      </p>
      <Link
        to="/"
        className="inline-block mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
      >
        Go Home
      </Link>
    </div>
  );
}
