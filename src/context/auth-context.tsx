'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';

export interface User {
  name: string;
  email: string;
  initials: string;
  avatarUrl: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  setUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('yartify-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Failed to parse user from localStorage', error);
      setUser(null);
    }
  }, []);

  const updateLocalStorage = (user: User | null) => {
    try {
      if (user) {
        localStorage.setItem('yartify-user', JSON.stringify(user));
      } else {
        localStorage.removeItem('yartify-user');
      }
    } catch (error) {
      console.error('Failed to save user to localStorage', error);
    }
  };

  const login = useCallback((userData: User) => {
    setUser(userData);
    updateLocalStorage(userData);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    updateLocalStorage(null);
    toast({
        title: "Logged Out",
        description: "You have been successfully logged out.",
    });
  }, [toast]);
  
  const handleSetUser = (updatedUser: User) => {
      setUser(updatedUser);
      updateLocalStorage(updatedUser);
  }

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout, setUser: handleSetUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
