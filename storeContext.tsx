import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Product, CartItem, Coupon, Partner, Fees, Notification } from './types';

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  coupons: Coupon[];
  partners: Partner[];
  appliedCoupon: Coupon | null;
  fees: Fees;
  bannedIps: string[];
  usersOnline: number;
  currentUserIp: string;
  notification: Notification | null;
  addToCart: (product: Product, size: string) => void;
  removeFromCart: (id: string, size: string) => void;
  updateCartQuantity: (id: string, qty: number, size: string) => void;
  applyCoupon: (code: string) => boolean;
  addProduct: (product: Product) => void;
  removeProduct: (id: string) => void;
  updateProduct: (id: string, data: Partial<Product>) => void;
  addCoupon: (code: string, discount: number) => void;
  removeCoupon: (code: string) => void;
  addPartner: (partner: Partner) => void;
  removePartner: (code: string) => void;
  setFees: (fees: Fees) => void;
  toggleBanIp: (ip: string) => void;
  notify: (msg: string, type?: 'info' | 'error') => void;
}

const INITIAL_PRODUCTS: Product[] = [
  { id: '1', name: 'ESSENCE TEE v1', price: 189.90, costPrice: 45.00, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000', stock: 12, views: 452 },
  { id: '2', name: 'HEAVY HOODIE ALPHA', price: 349.90, costPrice: 85.00, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000', stock: 5, views: 890 },
  { id: '3', name: 'CARGO PANTS PERIMETER', price: 279.90, costPrice: 65.00, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1000', stock: 8, views: 120 },
  { id: '4', name: 'TECHNICAL CAP ARC', price: 129.90, costPrice: 22.00, image: 'https://images.unsplash.com/photo-1534215754734-18e55d13e346?q=80&w=1000', stock: 2, views: 331 },
];

const INITIAL_PARTNERS: Partner[] = [
  { name: 'Ricardo S.', code: 'RICARDO10', clicks: 1450, sales: 8900.50, roi: 'High' },
  { name: 'Ana Clara', code: 'ANAC', clicks: 820, sales: 4200.00, roi: 'Mid' },
];

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([{ code: 'WELCOME10', discount: 10 }]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [partners, setPartners] = useState<Partner[]>(INITIAL_PARTNERS);
  const [fees, setFees] = useState<Fees>({ tax: 6, gateway: 4, packaging: 12, shipping: 25 });
  const [bannedIps, setBannedIps] = useState<string[]>(['192.168.1.50']);
  const [usersOnline, setUsersOnline] = useState(24);
  const [notification, setNotification] = useState<Notification | null>(null);
  const [currentUserIp] = useState('177.34.12.90');

  useEffect(() => {
    const timer = setInterval(() => {
      setUsersOnline(prev => Math.max(12, prev + (Math.random() > 0.5 ? 1 : -1)));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const notify = useCallback((msg: string, type: 'info' | 'error' = 'info') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  }, []);

  const addToCart = (product: Product, size: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map(item => item.id === product.id && item.selectedSize === size 
          ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1, selectedSize: size }];
    });
    notify(`Adicionado: ${product.name} (${size})`);
  };

  const removeFromCart = (id: string, size: string) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.selectedSize === size)));
  };

  const updateCartQuantity = (id: string, qty: number, size: string) => {
    if (qty < 1) return removeFromCart(id, size);
    setCart(prev => prev.map(item => item.id === id && item.selectedSize === size ? { ...item, quantity: qty } : item));
  };

  const applyCoupon = (code: string) => {
    const coupon = coupons.find(c => c.code.toUpperCase() === code.toUpperCase());
    if (coupon) {
      setAppliedCoupon(coupon);
      notify(`Cupom ${coupon.code} aplicado!`);
      return true;
    }
    notify("Cupom inválido", "error");
    return false;
  };

  const addProduct = (p: Product) => setProducts([...products, p]);
  const removeProduct = (id: string) => setProducts(products.filter(p => p.id !== id));
  const updateProduct = (id: string, data: Partial<Product>) => 
    setProducts(products.map(p => p.id === id ? { ...p, ...data } : p));

  const addCoupon = (code: string, discount: number) => setCoupons([...coupons, { code: code.toUpperCase(), discount }]);
  const removeCoupon = (code: string) => setCoupons(coupons.filter(c => c.code !== code));

  const addPartner = (p: Partner) => setPartners([...partners, p]);
  const removePartner = (code: string) => setPartners(partners.filter(p => p.code !== code));

  const toggleBanIp = (ip: string) => {
    setBannedIps(prev => prev.includes(ip) ? prev.filter(i => i !== ip) : [...prev, ip]);
  };

  return (
    <StoreContext.Provider value={{
      products, cart, coupons, partners, appliedCoupon, fees, bannedIps, usersOnline, currentUserIp, notification,
      addToCart, removeFromCart, updateCartQuantity, applyCoupon, addProduct, removeProduct, updateProduct,
      addCoupon, removeCoupon, addPartner, removePartner, setFees, toggleBanIp, notify
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};