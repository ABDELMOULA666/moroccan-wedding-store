import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { StoreData, Product, HeroData, AboutData, ContactData, StoreSettings, CartItem, Order, OrderStatus } from '../types';
import { initialData } from '../data/initialData';

interface StoreContextType {
  storeData: StoreData;
  updateHero: (hero: HeroData) => void;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  updateAbout: (about: AboutData) => void;
  updateContact: (contact: ContactData) => void;
  updateSettings: (settings: StoreSettings) => void;
  resetData: () => void;
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (index: number) => void;
  updateCartQty: (index: number, qty: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  updateOrderNotes: (id: string, notes: string) => void;
  deleteOrder: (id: string) => void;
  clearOrders: () => void;
}

const StoreContext = createContext<StoreContextType | null>(null);

function getInitialData(): StoreData {
  try {
    const saved = localStorage.getItem('bilalStyleStore');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (!parsed.settings) parsed.settings = initialData.settings;
      if (!parsed.settings.socialMedia) parsed.settings.socialMedia = initialData.settings.socialMedia;
      if (!parsed.settings.marketing) parsed.settings.marketing = initialData.settings.marketing;
      if (!parsed.settings.delivery) parsed.settings.delivery = initialData.settings.delivery;
      if (parsed.settings.defaultDeliveryFee === undefined) parsed.settings.defaultDeliveryFee = initialData.settings.defaultDeliveryFee;
      if (parsed.settings.freeDeliveryAbove === undefined) parsed.settings.freeDeliveryAbove = initialData.settings.freeDeliveryAbove;
      return parsed;
    }
    return initialData;
  } catch { return initialData; }
}

function getInitialCart(): CartItem[] {
  try { const s = localStorage.getItem('bilalStyleCart'); return s ? JSON.parse(s) : []; } catch { return []; }
}

function getInitialOrders(): Order[] {
  try { const s = localStorage.getItem('bilalStyleOrders'); return s ? JSON.parse(s) : []; } catch { return []; }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [storeData, setStoreData] = useState<StoreData>(getInitialData);
  const [cart, setCart] = useState<CartItem[]>(getInitialCart);
  const [orders, setOrders] = useState<Order[]>(getInitialOrders);

  useEffect(() => { localStorage.setItem('bilalStyleStore', JSON.stringify(storeData)); }, [storeData]);
  useEffect(() => { localStorage.setItem('bilalStyleCart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('bilalStyleOrders', JSON.stringify(orders)); }, [orders]);

  const updateHero = useCallback((h: HeroData) => setStoreData(p => ({ ...p, hero: h })), []);
  const addProduct = useCallback((p: Product) => setStoreData(prev => ({ ...prev, products: [...prev.products, p] })), []);
  const updateProduct = useCallback((p: Product) => setStoreData(prev => ({ ...prev, products: prev.products.map(x => x.id === p.id ? p : x) })), []);
  const deleteProduct = useCallback((id: string) => setStoreData(prev => ({ ...prev, products: prev.products.filter(p => p.id !== id) })), []);
  const updateAbout = useCallback((a: AboutData) => setStoreData(p => ({ ...p, about: a })), []);
  const updateContact = useCallback((c: ContactData) => setStoreData(p => ({ ...p, contact: c })), []);
  const updateSettings = useCallback((s: StoreSettings) => setStoreData(p => ({ ...p, settings: s })), []);
  const resetData = useCallback(() => { setStoreData(initialData); localStorage.removeItem('bilalStyleStore'); }, []);

  const addToCart = useCallback((item: CartItem) => {
    setCart(prev => {
      const idx = prev.findIndex(c => c.productId === item.productId && c.size === item.size && c.color === item.color && c.type === item.type);
      if (idx >= 0) { const u = [...prev]; u[idx] = { ...u[idx], quantity: u[idx].quantity + item.quantity }; return u; }
      return [...prev, item];
    });
  }, []);
  const removeFromCart = useCallback((i: number) => setCart(p => p.filter((_, x) => x !== i)), []);
  const updateCartQty = useCallback((i: number, q: number) => { if (q < 1) return; setCart(p => p.map((item, x) => x === i ? { ...item, quantity: q } : item)); }, []);
  const clearCart = useCallback(() => { setCart([]); localStorage.removeItem('bilalStyleCart'); }, []);
  const cartTotal = cart.reduce((s, i) => s + (i.type === 'sale' ? i.price : i.rentalPrice) * i.quantity, 0);
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  const addOrder = useCallback((order: Order) => setOrders(prev => [order, ...prev]), []);
  const updateOrderStatus = useCallback((id: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status, updatedAt: new Date().toISOString() } : o));
  }, []);
  const updateOrderNotes = useCallback((id: string, notes: string) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, notes, updatedAt: new Date().toISOString() } : o));
  }, []);
  const deleteOrder = useCallback((id: string) => setOrders(prev => prev.filter(o => o.id !== id)), []);
  const clearOrders = useCallback(() => { setOrders([]); localStorage.removeItem('bilalStyleOrders'); }, []);

  return (
    <StoreContext.Provider value={{
      storeData, updateHero, addProduct, updateProduct, deleteProduct,
      updateAbout, updateContact, updateSettings, resetData,
      cart, addToCart, removeFromCart, updateCartQty, clearCart, cartTotal, cartCount,
      orders, addOrder, updateOrderStatus, updateOrderNotes, deleteOrder, clearOrders
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
}
