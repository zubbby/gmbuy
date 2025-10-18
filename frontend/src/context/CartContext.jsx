import React, { createContext, useState, useContext, useEffect } from 'react';
import { cartAPI } from '../services/api';
import { useAuth } from './AuthContext';
import { toast } from 'react-toastify';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    } else {
      setCart(null);
    }
  }, [isAuthenticated]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await cartAPI.get();
      setCart(response.data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      const response = await cartAPI.addItem({ product_id: productId, quantity });
      setCart(response.data);
      toast.success('Item added to cart');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to add item to cart');
      throw error;
    }
  };

  const updateCartItem = async (itemId, quantity) => {
    try {
      const response = await cartAPI.updateItem({ item_id: itemId, quantity });
      setCart(response.data);
      toast.success('Cart updated');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to update cart');
      throw error;
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      const response = await cartAPI.removeItem({ item_id: itemId });
      setCart(response.data);
      toast.success('Item removed from cart');
      return response.data;
    } catch (error) {
      toast.error('Failed to remove item from cart');
      throw error;
    }
  };

  const clearCart = async () => {
    try {
      const response = await cartAPI.clear();
      setCart(response.data);
      toast.success('Cart cleared');
      return response.data;
    } catch (error) {
      toast.error('Failed to clear cart');
      throw error;
    }
  };

  const value = {
    cart,
    loading,
    fetchCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    itemCount: cart?.total_items || 0,
    subtotal: cart?.subtotal || 0,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
