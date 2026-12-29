import React, { useCallback, useEffect, useState } from 'react';
import { CartContext, type CartItem } from './cart-context';

// Read once, before the first render. Loading it in an effect would run after the
// order-complete page has cleared the cart, and bring the bought items back.
const loadSavedCart = (): CartItem[] => {
  try {
    const saved = JSON.parse(localStorage.getItem('cart') ?? '[]');
    return Array.isArray(saved) ? saved : [];
  } catch (e) {
    console.error('Failed to read cart from localStorage', e);
    return [];
  }
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(loadSavedCart);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (item: CartItem) => {
    // Check if item with same ID and same keys already exists
    const existingItem = items.find(i => 
      i.id === item.id && 
      JSON.stringify(i.selectedKeys?.sort()) === JSON.stringify(item.selectedKeys?.sort())
    );

    if (!existingItem) {
      setItems([...items, item]);
    }
  };

  const removeFromCart = (id: string) => {
    // For simplicity, we remove all instances of this arrangement ID
    // In a more complex store, we'd remove by a unique cart item ID
    setItems(items.filter(i => i.id !== id));
  };

  const clearCart = useCallback(() => setItems([]), []);

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
};
