import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { formatPrice } from "../utils/currency";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { Link } from "react-router-dom";

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useCart();
  const { showToast } = useToast();

  const handleMoveToCart = (product) => {
    addToCart(product);
    toggleWishlist(product);
    showToast(`Moved ${product.name} to cart`);
  };

  return (
    <div className="fade-in space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          My Wishlist ({wishlist.length})
        </h1>
        <Button to="/shop" variant="outline" size="sm">
          Continue Shopping
        </Button>
      </div>

      {wishlist.length === 0 ? (
        <Card padding="p-8" className="text-center space-y-4">
          <p className="text-slate-500">Your wishlist is empty.</p>
          <Button to="/shop">Explore Products</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {wishlist.map((product) => (
            <Card key={product.id} padding="p-4" className="flex flex-col">
              <Link to={`/product/${product.id}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-44 object-cover rounded-xl"
                />
              </Link>
              <div className="mt-3 flex-1 flex flex-col">
                <Link
                  to={`/product/${product.id}`}
                  className="font-semibold text-slate-900 hover:text-teal-600"
                >
                  {product.name}
                </Link>
                <p className="mt-1 font-bold text-teal-700">
                  {formatPrice(product.price)}
                </p>
                <div className="mt-4 flex gap-2">
                  <Button
                    onClick={() => handleMoveToCart(product)}
                    size="sm"
                    className="flex-1"
                  >
                    Move to Cart
                  </Button>
                  <Button
                    onClick={() => {
                      toggleWishlist(product);
                      showToast("Removed from wishlist", "info");
                    }}
                    variant="outline"
                    size="sm"
                  >
                    Remove
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
