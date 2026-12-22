// Shared constants used across pages and admin components (avoids duplication)

export const ORDER_STATUSES = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

export const ORDER_STATUS_BADGE = {
  Pending: "amber",
  Processing: "indigo",
  Shipped: "indigo",
  Delivered: "emerald",
  Cancelled: "rose",
};

// Supported promo codes: code -> discount calculator
export const PROMO_CODES = {
  WELCOME10: (subtotal) => Math.round(subtotal * 0.1),
  SAVE100: (subtotal) => Math.min(100, subtotal),
};
