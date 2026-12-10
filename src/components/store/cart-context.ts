import { createContext, useContext } from 'react';

export interface CartItem {
  id: string;
  title: string;
  price: number;
  composer: string;
  selectedKeys?: string[]; // Added selectedKeys
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  total: number;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
