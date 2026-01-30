import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from "react";
import type { User } from "@/types";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  signup: (name: string, email: string, password: string) => Promise<void>;
  addToWardrobe: (fragranceId: string) => void;
  removeFromWardrobe: (fragranceId: string) => void;
  addToWishlist: (fragranceId: string) => void;
  removeFromWishlist: (fragranceId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse stored user:", e);
        localStorage.removeItem("user");
      }
    }
  }, []);

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  const login = useCallback(async (email: string, password: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // Mock user data
    const mockUser: User = {
      id: "user-1",
      name: email.split("@")[0],
      email,
      wardrobe: [],
      wishlist: [],
    };
    
    setUser(mockUser);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const signup = useCallback(async (name: string, email: string, password: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const mockUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      wardrobe: [],
      wishlist: [],
    };
    
    setUser(mockUser);
  }, []);

  const addToWardrobe = useCallback((fragranceId: string) => {
    setUser((prev) => {
      if (!prev) return prev;
      if (prev.wardrobe.includes(fragranceId)) return prev;
      return { ...prev, wardrobe: [...prev.wardrobe, fragranceId] };
    });
  }, []);

  const removeFromWardrobe = useCallback((fragranceId: string) => {
    setUser((prev) => {
      if (!prev) return prev;
      return { ...prev, wardrobe: prev.wardrobe.filter((id) => id !== fragranceId) };
    });
  }, []);

  const addToWishlist = useCallback((fragranceId: string) => {
    setUser((prev) => {
      if (!prev) return prev;
      if (prev.wishlist.includes(fragranceId)) return prev;
      return { ...prev, wishlist: [...prev.wishlist, fragranceId] };
    });
  }, []);

  const removeFromWishlist = useCallback((fragranceId: string) => {
    setUser((prev) => {
      if (!prev) return prev;
      return { ...prev, wishlist: prev.wishlist.filter((id) => id !== fragranceId) };
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        signup,
        addToWardrobe,
        removeFromWardrobe,
        addToWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
