'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import type { Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface WishlistContextType {
  wishlist: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: number) => void;
  isInWishlist: (productId: number) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedWishlist = localStorage.getItem('yartify-wishlist');
      if (storedWishlist) {
        setWishlist(JSON.parse(storedWishlist));
      }
    } catch (error) {
      console.error('Failed to parse wishlist from localStorage', error);
      setWishlist([]);
    }
  }, []);

  const updateLocalStorage = (updatedWishlist: Product[]) => {
    try {
      localStorage.setItem('yartify-wishlist', JSON.stringify(updatedWishlist));
    } catch (error) {
      console.error('Failed to save wishlist to localStorage', error);
    }
  };

  const addToWishlist = useCallback((product: Product) => {
    setWishlist(prevWishlist => {
      if (prevWishlist.some(item => item.id === product.id)) {
        return prevWishlist; // Already in wishlist
      }
      const updatedWishlist = [...prevWishlist, product];
      updateLocalStorage(updatedWishlist);
      toast({
        title: "Added to Wishlist!",
        description: `${product.name} is now in your wishlist.`,
      });
      return updatedWishlist;
    });
  }, [toast]);

  const removeFromWishlist = useCallback((productId: number) => {
    setWishlist(prevWishlist => {
      const updatedWishlist = prevWishlist.filter(item => item.id !== productId);
      updateLocalStorage(updatedWishlist);
      const removedItem = prevWishlist.find(item => item.id === productId);
      if (removedItem) {
          toast({
            title: "Removed from Wishlist",
            description: `${removedItem.name} has been removed.`,
            variant: "destructive",
        });
      }
      return updatedWishlist;
    });
  }, [toast]);

  const isInWishlist = useCallback((productId: number) => {
    return wishlist.some(item => item.id === productId);
  }, [wishlist]);

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = (): WishlistContextType => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
