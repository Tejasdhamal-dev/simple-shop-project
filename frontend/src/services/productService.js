import { apiRequest } from "./apiClient";

// [MOCK / LOCALSTORAGE - UNCOMMENT THESE IMPORTS WHEN RUNNING WITHOUT BACKEND]
// import { PRODUCTS as DEFAULT_PRODUCTS } from "../data/products";
// import { getStorageItem, setStorageItem } from "../utils/storage";
// const PRODUCTS_KEY = "simpleshop_products_v3";

export const productService = {
  // =========================================================================
  // [PYTHON BACKEND API - ACTIVE]
  // =========================================================================
  async getAll() {
    return apiRequest("/products");
  },

  async create(productData) {
    await apiRequest("/products", {
      method: "POST",
      body: JSON.stringify(productData),
    });
    return this.getAll();
  },

  async update(id, updatedData) {
    await apiRequest(`/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(updatedData),
    });
    return this.getAll();
  },

  async remove(id) {
    await apiRequest(`/products/${id}`, { method: "DELETE" });
    return this.getAll();
  },

  // =========================================================================
  // [MOCK / LOCALSTORAGE - COMMENT BACKEND ABOVE & UNCOMMENT THIS TO RUN LOCAL]
  // =========================================================================
  // getAll() {
  //   return getStorageItem(PRODUCTS_KEY, DEFAULT_PRODUCTS);
  // },
  //
  // create(productData) {
  //   const products = this.getAll();
  //   const nextId = products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;
  //   const newProduct = {
  //     id: nextId,
  //     name: productData.name.trim(),
  //     price: Number(productData.price),
  //     category: productData.category.trim() || "General",
  //     rating: Number(productData.rating) || 4.5,
  //     stock: Number(productData.stock) || 0,
  //     image: productData.image.trim() || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
  //     description: productData.description.trim(),
  //     features: productData.features || [],
  //   };
  //   const next = [...products, newProduct];
  //   setStorageItem(PRODUCTS_KEY, next);
  //   return next;
  // },
  //
  // update(id, updatedData) {
  //   const next = this.getAll().map((p) =>
  //     p.id === id ? { ...p, ...updatedData, price: Number(updatedData.price), stock: Number(updatedData.stock) } : p
  //   );
  //   setStorageItem(PRODUCTS_KEY, next);
  //   return next;
  // },
  //
  // remove(id) {
  //   const next = this.getAll().filter((p) => p.id !== id);
  //   setStorageItem(PRODUCTS_KEY, next);
  //   return next;
  // },
  //
  // reset() {
  //   setStorageItem(PRODUCTS_KEY, DEFAULT_PRODUCTS);
  //   return DEFAULT_PRODUCTS;
  // },
  //
  // deductStock(orderedItems) {
  //   const qtyById = new Map(orderedItems.map((i) => [i.id, i.qty]));
  //   const next = this.getAll().map((p) => {
  //     const orderedQty = qtyById.get(p.id);
  //     return orderedQty ? { ...p, stock: Math.max(0, p.stock - orderedQty) } : p;
  //   });
  //   setStorageItem(PRODUCTS_KEY, next);
  //   return next;
  // },
};
