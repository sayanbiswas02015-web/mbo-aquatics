"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { CartItem, ContactMessage, OrderRecord, Product, WholesaleInquiry } from "@/types/store";
import { PRODUCTS, SEEDED_ORDERS } from "@/data/catalog";
import { calculateChargeableShipping, evaluateCoupon } from "@/data/shipping";

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
}

interface StoreContextValue {
  products: Product[];
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartRegularTotal: number;
  cartSavings: number;
  hasLivestockInCart: boolean;
  wishlist: string[];
  compareIds: string[];
  shippingState: string;
  shippingPin: string;
  shippingQuote: ReturnType<typeof calculateChargeableShipping>;
  couponCode: string;
  couponDiscount: number;
  couponMessage: string;
  orders: OrderRecord[];
  wholesaleInquiries: WholesaleInquiry[];
  contactMessages: ContactMessage[];
  user: UserProfile | null;
  isCartDrawerOpen: boolean;
  isSearchOpen: boolean;
  isExitPopupOpen: boolean;
  quickViewProduct: Product | null;
  toastMessage: string | null;
  hydrated: boolean;
  getProduct: (id: string) => Product | undefined;
  updateProduct: (id: string, patch: Partial<Pick<Product, "stock" | "salePrice" | "regularPrice" | "name">>) => void;
  addProduct: (product: Product) => void;
  updateOrderStatus: (
    orderId: string,
    status: OrderRecord["status"],
    trackingNumber?: string,
    courierPartner?: string
  ) => void;
  addWholesaleInquiry: (inquiry: Omit<WholesaleInquiry, "id" | "createdAt">) => void;
  addContactMessage: (msg: Omit<ContactMessage, "id" | "createdAt">) => void;
  addToCart: (productId: string, quantity?: number, openDrawer?: boolean) => void;
  updateCartQty: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  toggleCompare: (productId: string) => void;
  isInCompare: (productId: string) => boolean;
  setShippingState: (stateName: string) => void;
  setShippingPin: (pin: string) => void;
  applyCoupon: (code: string) => { valid: boolean; message: string };
  removeCoupon: () => void;
  placeOrder: (
    order: Omit<
      OrderRecord,
      "orderId" | "status" | "dispatchDate" | "courierPartner" | "trackingNumber" | "createdAt"
    >
  ) => OrderRecord;
  loginUser: (profile: UserProfile) => void;
  logoutUser: () => void;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openExitPopup: () => void;
  closeExitPopup: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  products: "mbo_products_v1",
  cart: "mbo_cart_v1",
  wishlist: "mbo_wishlist_v1",
  compare: "mbo_compare_v1",
  shippingState: "mbo_ship_state_v1",
  shippingPin: "mbo_ship_pin_v1",
  coupon: "mbo_coupon_v1",
  orders: "mbo_orders_v1",
  wholesale: "mbo_wholesale_v1",
  contacts: "mbo_contacts_v1",
  user: "mbo_user_v1",
  exitShown: "mbo_exit_shown_v1",
};

const SEEDED_WHOLESALE: WholesaleInquiry[] = [
  {
    id: "wh-101",
    fullName: "Subhankar Aqua Pet Mart",
    email: "subhankar.aquatics@example.com",
    mobile: "9831044556",
    buyerType: "Aquarium Retailer",
    addressPin: "Siliguri, West Bengal - 734001",
    requirements: "40 pairs Full Red Albino Guppy, 25 Halfmoon Bettas, 150 Cherry Shrimp",
    createdAt: "2026-12-01T11:30:00+05:30",
  },
];

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(["mbo-002", "mbo-003"]);
  const [compareIds, setCompareIds] = useState<string[]>(["mbo-001", "mbo-002"]);
  const [shippingState, setShippingStateState] = useState<string>("West Bengal");
  const [shippingPin, setShippingPinState] = useState<string>("743145");
  const [couponCode, setCouponCode] = useState<string>("");
  const [orders, setOrders] = useState<OrderRecord[]>(SEEDED_ORDERS);
  const [wholesaleInquiries, setWholesaleInquiries] = useState<WholesaleInquiry[]>(SEEDED_WHOLESALE);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);

  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isExitPopupOpen, setIsExitPopupOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(t);
  }, [toastMessage]);

  useEffect(() => {
    try {
      const savedProducts = localStorage.getItem(STORAGE_KEYS.products);
      if (savedProducts) setProducts(JSON.parse(savedProducts));

      const savedCart = localStorage.getItem(STORAGE_KEYS.cart);
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedWish = localStorage.getItem(STORAGE_KEYS.wishlist);
      if (savedWish) setWishlist(JSON.parse(savedWish));

      const savedCompare = localStorage.getItem(STORAGE_KEYS.compare);
      if (savedCompare) setCompareIds(JSON.parse(savedCompare));

      const savedState = localStorage.getItem(STORAGE_KEYS.shippingState);
      if (savedState) setShippingStateState(savedState);

      const savedPin = localStorage.getItem(STORAGE_KEYS.shippingPin);
      if (savedPin) setShippingPinState(savedPin);

      const savedCoupon = localStorage.getItem(STORAGE_KEYS.coupon);
      if (savedCoupon) setCouponCode(savedCoupon);

      const savedOrders = localStorage.getItem(STORAGE_KEYS.orders);
      if (savedOrders) {
        const parsed: OrderRecord[] = JSON.parse(savedOrders);
        const hasSeeded = parsed.some((o) => o.orderId === SEEDED_ORDERS[0].orderId);
        setOrders(hasSeeded ? parsed : [...parsed, ...SEEDED_ORDERS]);
      }

      const savedWholesale = localStorage.getItem(STORAGE_KEYS.wholesale);
      if (savedWholesale) setWholesaleInquiries(JSON.parse(savedWholesale));

      const savedContacts = localStorage.getItem(STORAGE_KEYS.contacts);
      if (savedContacts) setContactMessages(JSON.parse(savedContacts));

      const savedUser = localStorage.getItem(STORAGE_KEYS.user);
      if (savedUser) setUser(JSON.parse(savedUser));
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
      localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareIds));
      localStorage.setItem(STORAGE_KEYS.shippingState, shippingState);
      localStorage.setItem(STORAGE_KEYS.shippingPin, shippingPin);
      localStorage.setItem(STORAGE_KEYS.coupon, couponCode);
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
      localStorage.setItem(STORAGE_KEYS.wholesale, JSON.stringify(wholesaleInquiries));
      localStorage.setItem(STORAGE_KEYS.contacts, JSON.stringify(contactMessages));
      if (user) {
        localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEYS.user);
      }
    } catch {
      // Ignore storage errors
    }
  }, [
    hydrated,
    products,
    cart,
    wishlist,
    compareIds,
    shippingState,
    shippingPin,
    couponCode,
    orders,
    wholesaleInquiries,
    contactMessages,
    user,
  ]);

  useEffect(() => {
    if (!hydrated) return;
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 8) {
        const alreadyShown = sessionStorage.getItem(STORAGE_KEYS.exitShown);
        if (!alreadyShown) {
          sessionStorage.setItem(STORAGE_KEYS.exitShown, "1");
          setIsExitPopupOpen(true);
        }
      }
    };
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [hydrated]);

  const getProduct = useCallback(
    (id: string) => products.find((p) => p.id === id),
    [products]
  );

  const updateProduct = useCallback(
    (id: string, patch: Partial<Pick<Product, "stock" | "salePrice" | "regularPrice" | "name">>) => {
      setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
      showToast("Product updated live on storefront");
    },
    [showToast]
  );

  const addProduct = useCallback(
    (product: Product) => {
      setProducts((prev) => [product, ...prev]);
      showToast(`Added "${product.name}" to catalog`);
    },
    [showToast]
  );

  const updateOrderStatus = useCallback(
    (
      orderId: string,
      status: OrderRecord["status"],
      trackingNumber?: string,
      courierPartner?: string
    ) => {
      setOrders((prev) =>
        prev.map((o) =>
          o.orderId === orderId
            ? {
                ...o,
                status,
                trackingNumber: trackingNumber !== undefined ? trackingNumber : o.trackingNumber,
                courierPartner: courierPartner !== undefined ? courierPartner : o.courierPartner,
              }
            : o
        )
      );
      showToast(`Order ${orderId} updated to "${status}"`);
    },
    [showToast]
  );

  const addWholesaleInquiry = useCallback(
    (inquiry: Omit<WholesaleInquiry, "id" | "createdAt">) => {
      const record: WholesaleInquiry = {
        ...inquiry,
        id: `wh-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setWholesaleInquiries((prev) => [record, ...prev]);
    },
    []
  );

  const addContactMessage = useCallback(
    (msg: Omit<ContactMessage, "id" | "createdAt">) => {
      const record: ContactMessage = {
        ...msg,
        id: `msg-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setContactMessages((prev) => [record, ...prev]);
    },
    []
  );

  const addToCart = useCallback(
    (productId: string, quantity = 1, openDrawer = true) => {
      const product = getProduct(productId);
      if (!product || product.stock <= 0) {
        showToast("Sorry, this item is currently sold out.");
        return;
      }
      setCart((prev) => {
        const existing = prev.find((i) => i.productId === productId);
        if (existing) {
          const nextQty = Math.min(product.stock, existing.quantity + quantity);
          return prev.map((i) => (i.productId === productId ? { ...i, quantity: nextQty } : i));
        }
        return [...prev, { productId, quantity: Math.min(product.stock, quantity) }];
      });
      showToast(`Added "${product.name}" to your cart`);
      if (openDrawer) setIsCartDrawerOpen(true);
    },
    [getProduct, showToast]
  );

  const updateCartQty = useCallback(
    (productId: string, quantity: number) => {
      const product = getProduct(productId);
      const maxStock = product ? product.stock : 99;
      if (quantity <= 0) {
        setCart((prev) => prev.filter((i) => i.productId !== productId));
        return;
      }
      setCart((prev) =>
        prev.map((i) =>
          i.productId === productId ? { ...i, quantity: Math.min(maxStock, quantity) } : i
        )
      );
    },
    [getProduct]
  );

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setCouponCode("");
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        showToast(exists ? "Removed from Wishlist" : "Saved to Wishlist");
        return next;
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const toggleCompare = useCallback(
    (productId: string) => {
      setCompareIds((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast("Removed from Compare");
          return prev.filter((id) => id !== productId);
        }
        if (prev.length >= 4) {
          showToast("Compare supports up to 4 items. Replace one first.");
          return prev;
        }
        showToast("Added to Compare");
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const isInCompare = useCallback((productId: string) => compareIds.includes(productId), [compareIds]);

  const setShippingState = useCallback((stateName: string) => {
    setShippingStateState(stateName);
  }, []);

  const setShippingPin = useCallback((pin: string) => {
    setShippingPinState(pin);
  }, []);

  const cartStats = useMemo(() => {
    let count = 0;
    let subtotal = 0;
    let regularTotal = 0;
    let hasLivestock = false;
    for (const item of cart) {
      const p = products.find((prod) => prod.id === item.productId);
      if (!p) continue;
      count += item.quantity;
      subtotal += p.salePrice * item.quantity;
      regularTotal += p.regularPrice * item.quantity;
      if (p.isLiveStock) hasLivestock = true;
    }
    return {
      count,
      subtotal,
      regularTotal,
      savings: Math.max(0, regularTotal - subtotal),
      hasLivestock,
    };
  }, [cart, products]);

  const shippingQuote = useMemo(
    () => calculateChargeableShipping(shippingState, shippingPin, cartStats.subtotal),
    [shippingState, shippingPin, cartStats.subtotal]
  );

  const couponEval = useMemo(() => {
    if (!couponCode) return { valid: false, discount: 0, message: "" };
    return evaluateCoupon(couponCode, cartStats.subtotal);
  }, [couponCode, cartStats.subtotal]);

  const applyCoupon = useCallback(
    (code: string) => {
      const res = evaluateCoupon(code, cartStats.subtotal);
      if (res.valid && res.normalizedCode) {
        setCouponCode(res.normalizedCode);
        showToast(res.message);
      } else {
        showToast(res.message);
      }
      return { valid: res.valid, message: res.message };
    },
    [cartStats.subtotal, showToast]
  );

  const removeCoupon = useCallback(() => {
    setCouponCode("");
    showToast("Coupon removed");
  }, [showToast]);

  const placeOrder = useCallback(
    (
      payload: Omit<
        OrderRecord,
        "orderId" | "status" | "dispatchDate" | "courierPartner" | "trackingNumber" | "createdAt"
      >
    ) => {
      const num = Math.floor(1050 + Math.random() * 8900);
      const newOrder: OrderRecord = {
        ...payload,
        orderId: `MBO-2026-${num}`,
        status: "Order Confirmed",
        dispatchDate: "Next Mon–Thu Live Dispatch Window",
        courierPartner: "MBO Express Insulated Air / Surface Priority",
        trackingNumber: `MBOIN${num}WB`,
        createdAt: new Date().toISOString(),
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      setCouponCode("");
      return newOrder;
    },
    []
  );

  const loginUser = useCallback(
    (profile: UserProfile) => {
      setUser(profile);
      showToast(`Welcome back, ${profile.name}!`);
    },
    [showToast]
  );

  const logoutUser = useCallback(() => {
    setUser(null);
    showToast("Signed out of MBO account");
  }, [showToast]);

  const value: StoreContextValue = {
    products,
    cart,
    cartCount: cartStats.count,
    cartSubtotal: cartStats.subtotal,
    cartRegularTotal: cartStats.regularTotal,
    cartSavings: cartStats.savings,
    hasLivestockInCart: cartStats.hasLivestock,
    wishlist,
    compareIds,
    shippingState,
    shippingPin,
    shippingQuote,
    couponCode,
    couponDiscount: couponEval.valid ? couponEval.discount : 0,
    couponMessage: couponEval.message,
    orders,
    wholesaleInquiries,
    contactMessages,
    user,
    isCartDrawerOpen,
    isSearchOpen,
    isExitPopupOpen,
    quickViewProduct,
    toastMessage,
    hydrated,
    getProduct,
    updateProduct,
    addProduct,
    updateOrderStatus,
    addWholesaleInquiry,
    addContactMessage,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isInWishlist,
    toggleCompare,
    isInCompare,
    setShippingState,
    setShippingPin,
    applyCoupon,
    removeCoupon,
    placeOrder,
    loginUser,
    logoutUser,
    openCartDrawer: () => setIsCartDrawerOpen(true),
    closeCartDrawer: () => setIsCartDrawerOpen(false),
    openSearch: () => setIsSearchOpen(true),
    closeSearch: () => setIsSearchOpen(false),
    openExitPopup: () => setIsExitPopupOpen(true),
    closeExitPopup: () => setIsExitPopupOpen(false),
    openQuickView: (p) => setQuickViewProduct(p),
    closeQuickView: () => setQuickViewProduct(null),
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
