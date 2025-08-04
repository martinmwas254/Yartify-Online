
'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import type { Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('yartify-cart');
      if (storedCart) {
        setCart(JSON.parse(storedCart));
      }
    } catch (error) {
      console.error('Failed to parse cart from localStorage', error);
      setCart([]);
    }
  }, []);

  const updateLocalStorage = (updatedCart: CartItem[]) => {
    try {
      localStorage.setItem('yartify-cart', JSON.stringify(updatedCart));
    } catch (error) {
      console.error('Failed to save cart to localStorage', error);
    }
  };

  const addToCart = useCallback((product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      let updatedCart;
      if (existingItem) {
        updatedCart = prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        updatedCart = [...prevCart, { ...product, quantity: 1 }];
      }
      updateLocalStorage(updatedCart);
      toast({
        title: "Added to Cart!",
        description: `${product.name} is now in your cart.`,
      });
      return updatedCart;
    });
  }, [toast]);

  const removeFromCart = useCallback((productId: number) => {
    setCart(prevCart => {
      const updatedCart = prevCart.filter(item => item.id !== productId);
      updateLocalStorage(updatedCart);
      const removedItem = prevCart.find(item => item.id === productId);
      if (removedItem) {
        toast({
          title: "Removed from Cart",
          description: `${removedItem.name} has been removed.`,
          variant: "destructive",
        });
      }
      return updatedCart;
    });
  }, [toast]);
  
  const updateQuantity = useCallback((productId: number, quantity: number) => {
    setCart(prevCart => {
      if(quantity <= 0) {
        return prevCart.filter(item => item.id !== productId);
      }
      const updatedCart = prevCart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      );
      updateLocalStorage(updatedCart);
      return updatedCart;
    })
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    updateLocalStorage([]);
    toast({
        title: "Cart Cleared",
        description: "Your shopping cart has been emptied.",
    });
  }, [toast]);
  
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
