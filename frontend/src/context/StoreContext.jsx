import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import { productService } from "../services/productService";
import {
  orderService,
  messageService,
  reviewService,
} from "../services/orderService";

const StoreContext = createContext();

export function StoreProvider({ children }) {
  // =========================================================================
  // [FASTAPI BACKEND API - ACTIVE]
  // =========================================================================
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [messages, setMessages] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadInitialData() {
      try {
        const [prods, revs, ords] = await Promise.all([
          productService.getAll(),
          reviewService.getAllReviews(),
          orderService.getAllOrders(),
        ]);
        setProducts(prods);
        setReviews(revs);
        setOrders(ords);
      } finally {
        setLoading(false);
      }
    }
    loadInitialData();
  }, []);

  useEffect(() => {
    if (user?.role === "admin" && localStorage.getItem("simpleshop_token")) {
      messageService.getAllMessages().then(setMessages).catch(() => setMessages([]));
    } else {
      setMessages([]);
    }
  }, [user]);

  const addProduct = async (data) =>
    setProducts(await productService.create(data));
  const updateProduct = async (id, data) =>
    setProducts(await productService.update(id, data));
  const deleteProduct = async (id) =>
    setProducts(await productService.remove(id));
  const resetProducts = async () => setProducts(await productService.getAll());

  const placeOrder = async (orderData) => {
    const { next, newOrder } = await orderService.createOrder(orderData);
    setOrders(next);
    setProducts(await productService.getAll());
    return newOrder;
  };
  const updateOrderStatus = async (orderId, status) =>
    setOrders(await orderService.updateStatus(orderId, status));
  const cancelOrder = async (orderId) => {
    setOrders(await orderService.cancelOrder(orderId));
    setProducts(await productService.getAll());
  };
  const deleteOrder = async (orderId) =>
    setOrders(await orderService.removeOrder(orderId));

  const addMessage = async (msgData) => {
    const { next, newMessage } = await messageService.createMessage(msgData);
    setMessages(next);
    return newMessage;
  };
  const toggleMessageRead = async (id) =>
    setMessages(await messageService.toggleRead(id));
  const deleteMessage = async (id) =>
    setMessages(await messageService.removeMessage(id));

  const addReview = async (reviewData) => {
    const { next, newReview } = await reviewService.createReview(reviewData);
    setReviews(next);
    return newReview;
  };
  const getProductReviews = (productId) =>
    reviews.filter((r) => r.productId === Number(productId));
  const deleteReview = async (id) =>
    setReviews(await reviewService.removeReview(id));

  // =========================================================================
  // [MOCK / LOCALSTORAGE - COMMENT BACKEND ABOVE & UNCOMMENT THIS TO RUN LOCAL]
  // =========================================================================
  // const [products, setProducts] = useState(() => productService.getAll());
  // const [orders, setOrders] = useState(() => orderService.getAllOrders());
  // const [messages, setMessages] = useState(() => messageService.getAllMessages());
  // const [reviews, setReviews] = useState(() => reviewService.getAllReviews());
  // const loading = false;
  //
  // const addProduct = (data) => setProducts(productService.create(data));
  // const updateProduct = (id, data) => setProducts(productService.update(id, data));
  // const deleteProduct = (id) => setProducts(productService.remove(id));
  // const resetProducts = () => setProducts(productService.reset());
  //
  // const placeOrder = (orderData) => {
  //   const { next, newOrder } = orderService.createOrder(orderData);
  //   setOrders(next);
  //   setProducts(productService.deductStock(orderData.items));
  //   return newOrder;
  // };
  // const updateOrderStatus = (orderId, status) =>
  //   setOrders(orderService.updateStatus(orderId, status));
  // const deleteOrder = (orderId) => setOrders(orderService.removeOrder(orderId));
  //
  // const addMessage = (msgData) => {
  //   const { next, newMessage } = messageService.createMessage(msgData);
  //   setMessages(next);
  //   return newMessage;
  // };
  // const toggleMessageRead = (id) => setMessages(messageService.toggleRead(id));
  // const deleteMessage = (id) => setMessages(messageService.removeMessage(id));
  //
  // const addReview = (reviewData) => {
  //   const { next, newReview } = reviewService.createReview(reviewData);
  //   setReviews(next);
  //   return newReview;
  // };
  // const getProductReviews = (productId) =>
  //   reviews.filter((r) => r.productId === Number(productId));
  // const deleteReview = (id) => setReviews(reviewService.removeReview(id));

  return (
    <StoreContext.Provider
      value={{
        products,
        orders,
        messages,
        reviews,
        loading,
        addProduct,
        updateProduct,
        deleteProduct,
        resetProducts,
        placeOrder,
        updateOrderStatus,
        cancelOrder,
        deleteOrder,
        addMessage,
        toggleMessageRead,
        deleteMessage,
        addReview,
        getProductReviews,
        deleteReview,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
