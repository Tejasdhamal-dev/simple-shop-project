import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { formatPrice } from "../utils/currency";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import ProductCard from "../components/ProductCard";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { products, getProductReviews, addReview } = useStore();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [added, setAdded] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const product = products.find((p) => p.id === Number(id));
  const reviews = getProductReviews(id);
  const relatedProducts = product
    ? products
        .filter((p) => p.category === product.category && p.id !== product.id)
        .slice(0, 4)
    : [];

  if (!product) {
    return (
      <div className="fade-in text-center py-12 space-y-4">
        <h2 className="text-xl font-bold">Product not found</h2>
        <Button to="/shop">Back to Shop</Button>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    showToast(`Added ${product.name} to cart`);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    await addReview({
      productId: product.id,
      userName: user?.name || "Customer",
      rating,
      comment,
    });
    setComment("");
    setRating(5);
    showToast("Review submitted! Thank you.");
  };

  return (
    <div className="fade-in space-y-8">
      <Card padding="p-6 md:p-8">
        <Link
          to="/shop"
          className="text-sm text-teal-600 hover:underline mb-6 inline-block"
        >
          &larr; Back to Shop
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-64 sm:h-80 object-cover rounded-xl"
          />
          <div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                {product.category}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                ★ {product.rating} / 5 &bull;{" "}
                {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
              </span>
            </div>

            <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
              {product.name}
            </h1>
            <p className="mt-4 text-2xl font-bold text-teal-600">
              {formatPrice(product.price)}
            </p>
            <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
              {product.description}
            </p>

            {product.features && (
              <ul className="mt-4 space-y-1 text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
                {product.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
            )}

            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Button
                onClick={handleAdd}
                size="lg"
                disabled={product.stock === 0}
              >
                {product.stock === 0
                  ? "Out of Stock"
                  : added
                  ? "Added to Cart!"
                  : "Add to Cart"}
              </Button>
              <Button
                onClick={() => {
                  toggleWishlist(product);
                  showToast(
                    wishlisted ? "Removed from wishlist" : "Saved to wishlist",
                    "info"
                  );
                }}
                variant="outline"
                size="lg"
              >
                {wishlisted ? "♥ Wishlisted" : "♡ Wishlist"}
              </Button>
              <Button to="/cart" variant="ghost" size="lg">
                View Cart
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Customer Reviews Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Customer Reviews ({reviews.length})
          </h2>
          {reviews.length === 0 ? (
            <p className="text-sm text-slate-500">
              No reviews yet. Be the first to review this product!
            </p>
          ) : (
            <div className="space-y-3">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="border-b border-slate-100 dark:border-slate-800 pb-3 last:border-none"
                >
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {rev.userName}
                    </span>
                    <span className="text-amber-500 font-semibold">
                      {"★".repeat(rev.rating)}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">{rev.createdAt}</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="space-y-4 h-fit">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Write a Review
          </h2>
          {!user ? (
            <div className="space-y-3">
              <p className="text-sm text-slate-500">
                Please log in to leave a review.
              </p>
              <Button to="/login" size="sm">
                Login to Review
              </Button>
            </div>
          ) : (
            <form onSubmit={handleReviewSubmit} className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Rating
                </label>
                <select
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-800"
                >
                  <option value={5}>★★★★★ (5 - Excellent)</option>
                  <option value={4}>★★★★☆ (4 - Good)</option>
                  <option value={3}>★★★☆☆ (3 - Average)</option>
                  <option value={2}>★★☆☆☆ (2 - Fair)</option>
                  <option value={1}>★☆☆☆☆ (1 - Poor)</option>
                </select>
              </div>
              <Input
                label="Your Review"
                as="textarea"
                rows="3"
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience with this product..."
              />
              <Button type="submit" fullWidth>
                Submit Review
              </Button>
            </form>
          )}
        </Card>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Related in {product.category}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
