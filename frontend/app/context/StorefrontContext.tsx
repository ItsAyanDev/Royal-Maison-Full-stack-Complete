"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export interface StoreFragrance {
  _id: string;
  name: string;
  slug: string;
  category: string;
  costPrice?: number;
  price: number;
  description: string;
  volumeML: number;
  imageURL: string;
  inStock: boolean;
  featured?: boolean;
}

export interface CartItem {
  fragrance: StoreFragrance;
  quantity: number;
}

export interface OrderSlipItem {
  name: string;
  volumeML: number;
  imageURL: string;
  quantity: number;
  price: number;
}

export interface OrderSlip {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: {
    street: string;
    city: string;
    postalCode?: string;
  };
  items: OrderSlipItem[];
  subtotal: number;
  shippingFee: number;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
}

interface StorefrontConfigData {
  signatureSectionIds?: StoreFragrance[];
  newArrivalsSectionIds?: StoreFragrance[];
  exploreCenterId?: StoreFragrance | null;
  navbarSpotlightId?: StoreFragrance | null;
}

interface StorefrontContextType {
  allFragrances: StoreFragrance[];
  signatureExtraits: StoreFragrance[];
  newArrivalsList: StoreFragrance[];
  exploreCenter: StoreFragrance | null;
  navbarSpotlight: StoreFragrance | null;
  loading: boolean;
  refreshStorefront: () => Promise<void>;
  resolveImageUrl: (url?: string) => string;
  cart: CartItem[];
  totalItems: number;
  subtotal: number;
  bagOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  addToCart: (fragrance: StoreFragrance, qty?: number) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  lastOrderSlip: OrderSlip | null;
  setLastOrderSlip: (slip: OrderSlip | null) => void;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800";
const CART_KEY = "royal_maison_bag_v1";

const StorefrontContext = createContext<StorefrontContextType | null>(null);

export function StorefrontProvider({ children }: { children: React.ReactNode }) {
  const [allFragrances, setAllFragrances] = useState<StoreFragrance[]>([]);
  const [config, setConfig] = useState<StorefrontConfigData>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [bagOpen, setBagOpen] = useState<boolean>(false);
  const [lastOrderSlip, setLastOrderSlip] = useState<OrderSlip | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCart(parsed);
      }
    } catch {
      // ignore storage read error
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage write error
    }
  }, [cart]);

  const fetchStorefront = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/api/storefront`);
      const data = await res.json();
      if (data.success) {
        setAllFragrances(Array.isArray(data.fragrances) ? data.fragrances : []);
        setConfig(data.config || {});
      }
    } catch {
      // keep existing state if backend is offline
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStorefront();
  }, []);

  const resolveImageUrl = (url?: string) => {
    if (!url) return "/images/products/royal-oud.webp";
    const clean = url.trim().replace(/\\/g, "/");
    if (clean.startsWith("http://") || clean.startsWith("https://")) return clean;
    if (clean.startsWith("/uploads/")) return `${API_URL}${clean}`;
    if (clean.startsWith("uploads/")) return `${API_URL}/${clean}`;
    return clean.startsWith("/") ? clean : `/${clean}`;
  };

  const signatureExtraits = config.signatureSectionIds && config.signatureSectionIds.length > 0 ? config.signatureSectionIds.slice(0, 4) : allFragrances.slice(0, 4);
  const newArrivalsList = config.newArrivalsSectionIds && config.newArrivalsSectionIds.length > 0 ? config.newArrivalsSectionIds.slice(0, 4) : allFragrances.slice(0, 4);
  const exploreCenter = config.exploreCenterId || allFragrances.find((item) => item.featured) || allFragrances[0] || null;
  const navbarSpotlight = config.navbarSpotlightId || allFragrances.find((item) => item.featured) || allFragrances[0] || null;

  const openBag = () => setBagOpen(true);
  const closeBag = () => setBagOpen(false);

  const addToCart = (fragrance: StoreFragrance, qty = 1) => {
    if (!fragrance.inStock) return;
    setCart((prev) => {
      const existing = prev.find((row) => row.fragrance._id === fragrance._id);
      if (existing) {
        return prev.map((row) => row.fragrance._id === fragrance._id ? { ...row, quantity: row.quantity + qty } : row);
      }
      return [...prev, { fragrance, quantity: qty }];
    });
    setBagOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((row) => row.fragrance._id !== id));
  };

  const updateQty = (id: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prev) => prev.map((row) => (row.fragrance._id === id ? { ...row, quantity: qty } : row)));
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalItems = cart.reduce((sum, row) => sum + row.quantity, 0);
  const subtotal = cart.reduce((sum, row) => sum + row.fragrance.price * row.quantity, 0);

  return (
    <StorefrontContext.Provider value={{ allFragrances, signatureExtraits, newArrivalsList, exploreCenter, navbarSpotlight, loading, refreshStorefront: fetchStorefront, resolveImageUrl, cart, totalItems, subtotal, bagOpen, openBag, closeBag, addToCart, removeFromCart, updateQty, clearCart, lastOrderSlip, setLastOrderSlip }}>
      {children}
    </StorefrontContext.Provider>
  );
}

export function useStorefront() {
  const ctx = useContext(StorefrontContext);
  if (!ctx) throw new Error("useStorefront must be used inside StorefrontProvider");
  return ctx;
}