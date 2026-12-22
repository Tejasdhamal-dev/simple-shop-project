import { useStore } from "../../context/StoreContext";
import { useToast } from "../../context/ToastContext";

export default function AdminReviewsTab() {
  const { reviews, products, deleteReview } = useStore();
  const { showToast } = useToast();

  const getProductName = (productId) => {
    const found = products.find((p) => p.id === Number(productId));
    return found ? found.name : `Product #${productId}`;
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
      <h2 className="text-lg font-bold text-slate-900 dark:text-white">
        Customer Reviews ({reviews.length})
      </h2>
      {reviews.length === 0 ? (
        <p className="text-sm text-slate-500">No customer reviews yet.</p>
      ) : (
        <div className="space-y-3">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {rev.userName}
                  </span>
                  <span className="text-xs text-teal-600 font-medium">
                    on {getProductName(rev.productId)}
                  </span>
                  <span className="text-amber-500 text-xs font-bold">
                    {"★".repeat(rev.rating)}
                  </span>
                </div>
                <p className="text-xs text-slate-400">{rev.createdAt}</p>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {rev.comment}
                </p>
              </div>
              <button
                onClick={() => {
                  deleteReview(rev.id);
                  showToast("Review deleted", "info");
                }}
                className="text-sm text-rose-600 hover:underline cursor-pointer shrink-0"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
