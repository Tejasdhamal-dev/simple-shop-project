import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

// Public links shared by both desktop and mobile menus
const PUBLIC_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { cartCount, wishlistCount } = useCart();
  const { user, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition ${
      isActive
        ? "bg-slate-900 text-white dark:bg-teal-600"
        : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
    }`;

  // Build visible nav links once based on login & admin role
  const navLinks = [
    ...PUBLIC_LINKS,
    ...(user ? [{ to: "/orders", label: "My Orders" }] : []),
    ...(user?.role === "admin" ? [{ to: "/admin", label: "Admin" }] : []),
  ];

  return (
    <header className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 sticky top-0 z-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-1.5"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-teal-500 inline-block" />
          Simple<span className="text-teal-600">Shop</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass} end={item.end}>
              {item.label}
            </NavLink>
          ))}

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
            className="ml-1 p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {/* Wishlist Shortcut */}
          <Link
            to="/wishlist"
            className="px-2.5 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1"
          >
            <span className="text-rose-500">♥</span>
            <span className="text-xs font-bold">{wishlistCount}</span>
          </Link>

          {/* Auth Controls */}
          {user ? (
            <div className="flex items-center gap-2 ml-2 pl-2 border-l border-slate-200 dark:border-slate-700">
              <Link
                to="/profile"
                className="text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-teal-600"
              >
                Hi, {user.name}
              </Link>
              <button
                onClick={logout}
                className="px-3 py-1.5 rounded-lg text-sm font-medium border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 ml-2 pl-2 border-l border-slate-200 dark:border-slate-700">
              <NavLink to="/login" className={linkClass}>
                Login
              </NavLink>
              <NavLink
                to="/signup"
                className="px-3.5 py-2 rounded-lg text-sm font-semibold border border-teal-600 text-teal-700 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-slate-800 transition"
              >
                Sign Up
              </NavLink>
            </div>
          )}

          {/* Cart Button */}
          <Link
            to="/cart"
            className="ml-2 px-4 py-2 rounded-lg text-sm font-semibold bg-teal-600 text-white hover:bg-teal-700 transition flex items-center gap-2 shadow-sm"
          >
            <span>Cart</span>
            <span
              className={`bg-slate-900 text-white text-xs px-2 py-0.5 rounded-full ${
                cartCount > 0 ? "pulse-soft" : ""
              }`}
            >
              {cartCount}
            </span>
          </Link>
        </nav>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
            className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
          <Link
            to="/cart"
            onClick={closeMenu}
            className="px-3 py-1.5 rounded-lg text-sm font-semibold bg-teal-600 text-white flex items-center gap-1.5"
          >
            <span>Cart</span>
            <span className="bg-slate-900 text-white text-xs px-1.5 py-0.5 rounded-full">
              {cartCount}
            </span>
          </Link>
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <div className="md:hidden fade-in border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 space-y-2">
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={linkClass}
                onClick={closeMenu}
                end={item.end}
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink to="/wishlist" className={linkClass} onClick={closeMenu}>
              Wishlist ({wishlistCount})
            </NavLink>
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            {user ? (
              <div className="flex items-center justify-between">
                <Link
                  to="/profile"
                  onClick={closeMenu}
                  className="text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-teal-600"
                >
                  Hi, {user.name} (Profile)
                </Link>
                <button
                  onClick={() => {
                    logout();
                    closeMenu();
                  }}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium border border-slate-300 dark:border-slate-700"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="text-center py-2 rounded-lg text-sm font-medium border border-slate-300 dark:border-slate-700"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={closeMenu}
                  className="text-center py-2 rounded-lg text-sm font-medium bg-teal-600 text-white"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
