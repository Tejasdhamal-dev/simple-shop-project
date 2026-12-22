import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getStorageItem, setStorageItem } from "../utils/storage";

const CartContext = createContext();

const CART_KEY = "simpleshop_cart_v1";
const WISHLIST_KEY = "simpleshop_wishlist_v1";

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => getStorageItem(CART_KEY, []));
  const [wishlist, setWishlist] = useState(() =>
    getStorageItem(WISHLIST_KEY, [])
  );

  useEffect(() => {
    setStorageItem(CART_KEY, cart);
  }, [cart]);

  useEffect(() => {
    setStorageItem(WISHLIST_KEY, wishlist);
  }, [wishlist]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, newQty) => {
    if (newQty <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: newQty } : item))
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const isInWishlist = (id) => wishlist.some((item) => item.id === id);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );
  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );
  const wishlistCount = wishlist.length;

  const value = useMemo(
    () => ({
      cart,
      addToCart,
      updateQty,
      removeFromCart,
      clearCart,
      cartCount,
      cartTotal,
      wishlist,
      toggleWishlist,
      isInWishlist,
      wishlistCount,
    }),
    [cart, wishlist, cartCount, cartTotal, wishlistCount]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
