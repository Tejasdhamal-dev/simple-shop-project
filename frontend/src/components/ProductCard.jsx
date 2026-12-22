import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { formatPrice } from "../utils/currency";
import Button from "./ui/Button";

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const { showToast } = useToast();
  const wishlisted = isInWishlist(product.id);

  const handleAdd = () => {
    addToCart(product);
    showToast(`Added ${product.name} to cart`);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product);
    showToast(
      wishlisted ? "Removed from wishlist" : `Saved ${product.name} to wishlist`,
      "info"
    );
  };

  return (
    <div className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <Link to={`/product/${product.id}`} className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <button
          type="button"
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
          className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-base shadow-sm hover:scale-110 transition cursor-pointer"
        >
          <span className={wishlisted ? "text-rose-500" : "text-slate-500"}>
            {wishlisted ? "♥" : "♡"}
          </span>
        </button>
        {product.rating && (
          <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-slate-800 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
            ★ {product.rating}
          </span>
        )}
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs font-semibold uppercase tracking-wider text-teal-600">
          {product.category}
        </span>
        <Link
          to={`/product/${product.id}`}
          className="mt-1 text-lg font-semibold text-slate-900 dark:text-white hover:text-teal-600 transition-colors"
        >
          {product.name}
        </Link>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 line-clamp-2 flex-1">
          {product.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-bold text-slate-900 dark:text-white">
            {formatPrice(product.price)}
          </span>
          <div className="flex gap-2">
            <Button to={`/product/${product.id}`} variant="outline" size="sm">
              Details
            </Button>
            <Button
              onClick={handleAdd}
              size="sm"
              disabled={product.stock === 0}
            >
              {product.stock === 0 ? "Out" : "Add"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
