import { apiRequest } from "./apiClient";

// [MOCK / LOCALSTORAGE - UNCOMMENT THESE WHEN RUNNING WITHOUT BACKEND]
// import { getStorageItem, setStorageItem } from "../utils/storage";
// const ORDERS_KEY = "simpleshop_orders_v2";
// const MESSAGES_KEY = "simpleshop_messages_v1";
// const REVIEWS_KEY = "simpleshop_reviews_v1";

export const orderService = {
  // =========================================================================
  // [PYTHON BACKEND API - ACTIVE]
  // =========================================================================
  async getAllOrders() {
    return apiRequest("/orders");
  },

  async createOrder(orderData) {
    const newOrder = await apiRequest("/orders", {
      method: "POST",
      body: JSON.stringify(orderData),
    });
    const next = await this.getAllOrders();
    return { next, newOrder };
  },

  async updateStatus(orderId, status) {
    await apiRequest(`/orders/${orderId}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    return this.getAllOrders();
  },

  async cancelOrder(orderId) {
    await apiRequest(`/orders/${orderId}/cancel`, { method: "POST" });
    return this.getAllOrders();
  },

  async removeOrder(orderId) {
    await apiRequest(`/orders/${orderId}`, { method: "DELETE" });
    return this.getAllOrders();
  },

  // =========================================================================
  // [MOCK / LOCALSTORAGE - COMMENT BACKEND ABOVE & UNCOMMENT THIS TO RUN LOCAL]
  // =========================================================================
  // getAllOrders() {
  //   return getStorageItem(ORDERS_KEY, []);
  // },
  // createOrder({ customerName, customerEmail, items, total, discount = 0, promoCode = "", paymentMethod = "Cash on Delivery", paymentStatus = "Pending (COD)", paymentDetails = "", transactionId = "", shippingAddress = "", phone = "" }) {
  //   const orders = this.getAllOrders();
  //   const newOrder = {
  //     id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
  //     customerName: customerName || "Guest Customer",
  //     customerEmail: customerEmail || "guest@simpleshop.local",
  //     items: items.map(({ id, name, price, qty }) => ({ id, name, price, qty })),
  //     discount: Math.round(discount),
  //     promoCode,
  //     total: Math.round(total),
  //     paymentMethod,
  //     paymentStatus,
  //     paymentDetails,
  //     transactionId,
  //     shippingAddress,
  //     phone,
  //     status: "Pending",
  //     createdAt: new Date().toLocaleString(),
  //   };
  //   const next = [newOrder, ...orders];
  //   setStorageItem(ORDERS_KEY, next);
  //   return { next, newOrder };
  // },
  // updateStatus(orderId, status) {
  //   const next = this.getAllOrders().map((o) => (o.id === orderId ? { ...o, status } : o));
  //   setStorageItem(ORDERS_KEY, next);
  //   return next;
  // },
  // removeOrder(orderId) {
  //   const next = this.getAllOrders().filter((o) => o.id !== orderId);
  //   setStorageItem(ORDERS_KEY, next);
  //   return next;
  // },
};

export const messageService = {
  // =========================================================================
  // [PYTHON BACKEND API - ACTIVE]
  // =========================================================================
  async getAllMessages() {
    return apiRequest("/messages");
  },

  async createMessage(msgData) {
    const newMessage = await apiRequest("/messages", {
      method: "POST",
      body: JSON.stringify(msgData),
    });
    const next = await this.getAllMessages().catch(() => []);
    return { next, newMessage };
  },

  async toggleRead(id) {
    await apiRequest(`/messages/${id}/toggle-read`, { method: "PATCH" });
    return this.getAllMessages();
  },

  async removeMessage(id) {
    await apiRequest(`/messages/${id}`, { method: "DELETE" });
    return this.getAllMessages();
  },

  // =========================================================================
  // [MOCK / LOCALSTORAGE - COMMENT BACKEND ABOVE & UNCOMMENT THIS TO RUN LOCAL]
  // =========================================================================
  // getAllMessages() {
  //   return getStorageItem(MESSAGES_KEY, []);
  // },
  // createMessage({ name, email, message }) {
  //   const messages = this.getAllMessages();
  //   const newMessage = {
  //     id: `MSG-${Math.floor(100 + Math.random() * 900)}`,
  //     name: name.trim(),
  //     email: email.trim(),
  //     message: message.trim(),
  //     read: false,
  //     createdAt: new Date().toLocaleString(),
  //   };
  //   const next = [newMessage, ...messages];
  //   setStorageItem(MESSAGES_KEY, next);
  //   return { next, newMessage };
  // },
  // toggleRead(id) {
  //   const next = this.getAllMessages().map((m) => (m.id === id ? { ...m, read: !m.read } : m));
  //   setStorageItem(MESSAGES_KEY, next);
  //   return next;
  // },
  // removeMessage(id) {
  //   const next = this.getAllMessages().filter((m) => m.id !== id);
  //   setStorageItem(MESSAGES_KEY, next);
  //   return next;
  // },
};

export const reviewService = {
  // =========================================================================
  // [PYTHON BACKEND API - ACTIVE]
  // =========================================================================
  async getAllReviews() {
    return apiRequest("/reviews");
  },

  async createReview({ productId, userName, rating, comment }) {
    const newReview = await apiRequest("/reviews", {
      method: "POST",
      body: JSON.stringify({
        product_id: Number(productId),
        userName: userName || "Customer",
        rating: Number(rating),
        comment,
      }),
    });
    const next = await this.getAllReviews();
    return { next, newReview };
  },

  async removeReview(id) {
    await apiRequest(`/reviews/${id}`, { method: "DELETE" });
    return this.getAllReviews();
  },

  // =========================================================================
  // [MOCK / LOCALSTORAGE - COMMENT BACKEND ABOVE & UNCOMMENT THIS TO RUN LOCAL]
  // =========================================================================
  // getAllReviews() {
  //   return getStorageItem(REVIEWS_KEY, []);
  // },
  // createReview({ productId, userName, rating, comment }) {
  //   const reviews = this.getAllReviews();
  //   const newReview = {
  //     id: `REV-${Date.now()}`,
  //     productId: Number(productId),
  //     userName: userName || "Customer",
  //     rating: Number(rating),
  //     comment: comment.trim(),
  //     createdAt: new Date().toLocaleDateString(),
  //   };
  //   const next = [newReview, ...reviews];
  //   setStorageItem(REVIEWS_KEY, next);
  //   return { next, newReview };
  // },
  // removeReview(id) {
  //   const next = this.getAllReviews().filter((r) => r.id !== id);
  //   setStorageItem(REVIEWS_KEY, next);
  //   return next;
  // },
};
