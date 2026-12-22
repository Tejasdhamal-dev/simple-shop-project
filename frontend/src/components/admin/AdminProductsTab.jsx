import { useState } from "react";
import { useStore } from "../../context/StoreContext";
import { useToast } from "../../context/ToastContext";
import { formatPrice } from "../../utils/currency";

const EMPTY_PRODUCT_FORM = {
  name: "",
  price: "",
  category: "Electronics",
  stock: "",
  image: "",
  description: "",
};

export default function AdminProductsTab() {
  const { products, addProduct, updateProduct, deleteProduct, resetProducts } =
    useStore();
  const { showToast } = useToast();

  const [form, setForm] = useState(EMPTY_PRODUCT_FORM);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price) return;

    if (editingId !== null) {
      updateProduct(editingId, form);
      showToast(`Updated ${form.name}`);
      setEditingId(null);
    } else {
      addProduct(form);
      showToast(`Added ${form.name}`);
    }
    setForm(EMPTY_PRODUCT_FORM);
  };

  const startEdit = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      price: String(product.price),
      category: product.category,
      stock: String(product.stock),
      image: product.image,
      description: product.description,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_PRODUCT_FORM);
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 h-fit"
      >
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          {editingId !== null ? "Edit Product" : "Add New Product"}
        </h2>

        <input
          type="text"
          required
          placeholder="Product name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-800"
        />

        <div className="grid grid-cols-2 gap-3">
          <input
            type="number"
            required
            placeholder="Price (₹)"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-800"
          />
          <input
            type="number"
            required
            placeholder="Stock"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-800"
          />
        </div>

        <input
          type="text"
          required
          placeholder="Category (e.g. Electronics)"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-800"
        />

        <input
          type="url"
          placeholder="Image URL (optional)"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-800"
        />

        <textarea
          rows="3"
          required
          placeholder="Product description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-800"
        />

        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 py-2 bg-slate-900 dark:bg-teal-600 text-white text-sm font-semibold rounded-lg hover:bg-teal-700 transition cursor-pointer"
          >
            {editingId !== null ? "Save Changes" : "Add Product"}
          </button>
          {editingId !== null && (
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
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm w-full sm:w-64 bg-white dark:bg-slate-800"
          />
          <button
            onClick={() => {
              resetProducts();
              showToast("Reset to 50 default products", "info");
            }}
            className="text-xs font-medium text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-700 px-3 py-2 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            Reset Default Products
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <th className="py-2 pr-3">Product</th>
                <th className="py-2 pr-3">Category</th>
                <th className="py-2 pr-3">Price</th>
                <th className="py-2 pr-3">Stock</th>
                <th className="py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-slate-100 dark:border-slate-800"
                >
                  <td className="py-3 pr-3 font-medium text-slate-900 dark:text-white">
                    {p.name}
                  </td>
                  <td className="py-3 pr-3 text-slate-600 dark:text-slate-300">
                    {p.category}
                  </td>
                  <td className="py-3 pr-3 font-semibold">{formatPrice(p.price)}</td>
                  <td className="py-3 pr-3">{p.stock}</td>
                  <td className="py-3 text-right space-x-2">
                    <button
                      onClick={() => startEdit(p)}
                      className="text-teal-600 hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        deleteProduct(p.id);
                        showToast(`Deleted ${p.name}`, "info");
                      }}
                      className="text-rose-600 hover:underline cursor-pointer"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
