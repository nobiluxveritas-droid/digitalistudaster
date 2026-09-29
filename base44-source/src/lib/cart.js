import { useState, useEffect } from 'react';

const CART_KEY = 'dtt_cart';
const CART_EVENT = 'dtt-cart-change';

export function getCartItems() {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch { return []; }
}

function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(CART_EVENT));
}

export function addToCart(item) {
  const items = getCartItems();
  if (!items.find(i => i.id === item.id)) {
    saveCart([...items, item]);
  }
}

export function removeFromCart(id) {
  saveCart(getCartItems().filter(i => i.id !== id));
}

export function clearCart() {
  saveCart([]);
}

export function useCart() {
  const [items, setItems] = useState(getCartItems);
  useEffect(() => {
    const handler = () => setItems(getCartItems());
    window.addEventListener(CART_EVENT, handler);
    return () => window.removeEventListener(CART_EVENT, handler);
  }, []);
  return items;
}