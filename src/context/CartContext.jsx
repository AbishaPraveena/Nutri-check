import React, { createContext, useState, useContext } from 'react';

export const CartContext = createContext();

export const useCart = () => useContext(CartContext);

const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  const addToCart = (medicine) => {
    setCart((prev) => [...prev, medicine]);
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const placeOrder = () => {
    if (cart.length === 0) return;
    setOrders((prev) => [
      ...prev,
      {
        id: Date.now(),
        items: cart,
        total: cart.reduce((sum, item) => sum + item.price, 0)
      }
    ]);
    setCart([]);
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, orders, addToCart, removeFromCart, placeOrder, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;