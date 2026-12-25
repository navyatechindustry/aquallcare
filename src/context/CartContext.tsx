"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { PRODUCTS, type Product } from "@/data/products";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface StoredCart {
  items: { productId: string; quantity: number }[];
  includeInstallation: boolean;
  selectedLocality: string;
}

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  subtotalInr: number;
  includeInstallation: boolean;
  installationFeeInr: number;
  totalInr: number;
  selectedLocality: string;
  isDrawerOpen: boolean;
  hasOpenedDrawer: boolean;
  hydrated: boolean;
  addItem: (
    product: Product,
    quantity?: number,
    withInstallation?: boolean,
    openCartAfter?: boolean
  ) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  setIncludeInstallation: (value: boolean) => void;
  setSelectedLocality: (locality: string) => void;
  clearCart: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const STORAGE_KEY = "aqua_all_care_cart_v1";
const CART_EVENT = "aqua-cart-change";

const DEFAULT_STORED_CART: StoredCart = {
  items: [],
  includeInstallation: false,
  selectedLocality: "Dadar",
};

let cachedRaw: string | null = null;
let cachedParsed: StoredCart = DEFAULT_STORED_CART;

function getStoredSnapshot(): StoredCart {
  if (typeof window === "undefined") return DEFAULT_STORED_CART;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = DEFAULT_STORED_CART;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw) as Partial<StoredCart>;
    cachedParsed = {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      includeInstallation:
        typeof parsed.includeInstallation === "boolean"
          ? parsed.includeInstallation
          : false,
      selectedLocality:
        typeof parsed.selectedLocality === "string" && parsed.selectedLocality
          ? parsed.selectedLocality
          : "Dadar",
    };
    return cachedParsed;
  } catch {
    return DEFAULT_STORED_CART;
  }
}

function getServerSnapshot(): StoredCart {
  return DEFAULT_STORED_CART;
}

function writeStoredCart(next: StoredCart) {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    cachedParsed = next;
    window.localStorage.setItem(STORAGE_KEY, serialized);
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

function subscribeCart(listener: () => void) {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CART_EVENT, listener);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CART_EVENT, listener);
  };
}

const subscribeNoop = () => () => {};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const stored = useSyncExternalStore(
    subscribeCart,
    getStoredSnapshot,
    getServerSnapshot
  );
  const hydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [hasOpenedDrawer, setHasOpenedDrawer] = useState(false);

  const items = useMemo<CartItem[]>(() => {
    const resolved: CartItem[] = [];
    for (const entry of stored.items) {
      const product = PRODUCTS.find((p) => p.id === entry.productId);
      if (product && entry.quantity > 0) {
        resolved.push({
          product,
          quantity: Math.min(20, Math.floor(entry.quantity)),
        });
      }
    }
    return resolved;
  }, [stored.items]);

  const addItem = useCallback(
    (
      product: Product,
      quantity = 1,
      withInstallation?: boolean,
      openCartAfter = true
    ) => {
      const current = getStoredSnapshot();
      const idx = current.items.findIndex((i) => i.productId === product.id);
      const nextItems = [...current.items];
      if (idx >= 0) {
        nextItems[idx] = {
          productId: product.id,
          quantity: Math.min(20, nextItems[idx].quantity + quantity),
        };
      } else {
        nextItems.push({
          productId: product.id,
          quantity: Math.max(1, quantity),
        });
      }
      writeStoredCart({
        ...current,
        items: nextItems,
        includeInstallation: withInstallation
          ? true
          : current.includeInstallation,
      });
      if (openCartAfter) {
        setHasOpenedDrawer(true);
        setIsDrawerOpen(true);
      }
    },
    []
  );

  const removeItem = useCallback((productId: string) => {
    const current = getStoredSnapshot();
    writeStoredCart({
      ...current,
      items: current.items.filter((i) => i.productId !== productId),
    });
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    const current = getStoredSnapshot();
    if (quantity <= 0) {
      writeStoredCart({
        ...current,
        items: current.items.filter((i) => i.productId !== productId),
      });
      return;
    }
    writeStoredCart({
      ...current,
      items: current.items.map((i) =>
        i.productId === productId
          ? { ...i, quantity: Math.min(20, quantity) }
          : i
      ),
    });
  }, []);

  const setIncludeInstallation = useCallback((value: boolean) => {
    const current = getStoredSnapshot();
    writeStoredCart({ ...current, includeInstallation: value });
  }, []);

  const setSelectedLocality = useCallback((locality: string) => {
    const current = getStoredSnapshot();
    writeStoredCart({ ...current, selectedLocality: locality });
  }, []);

  const clearCart = useCallback(() => {
    const current = getStoredSnapshot();
    writeStoredCart({
      ...current,
      items: [],
      includeInstallation: false,
    });
  }, []);

  const openDrawer = useCallback(() => {
    setHasOpenedDrawer(true);
    setIsDrawerOpen(true);
  }, []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const totalCount = useMemo(
    () => items.reduce((acc, entry) => acc + entry.quantity, 0),
    [items]
  );

  const subtotalInr = useMemo(
    () =>
      items.reduce(
        (acc, entry) => acc + entry.product.priceInr * entry.quantity,
        0
      ),
    [items]
  );

  const hasInstallableItem = useMemo(
    () => items.some((entry) => entry.product.installAddonPriceInr > 0),
    [items]
  );

  const installationFeeInr =
    stored.includeInstallation && items.length > 0 && hasInstallableItem
      ? 299
      : 0;

  const totalInr = subtotalInr + installationFeeInr;

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalCount,
      subtotalInr,
      includeInstallation: stored.includeInstallation,
      installationFeeInr,
      totalInr,
      selectedLocality: stored.selectedLocality,
      isDrawerOpen,
      hasOpenedDrawer,
      hydrated,
      addItem,
      removeItem,
      updateQuantity,
      setIncludeInstallation,
      setSelectedLocality,
      clearCart,
      openDrawer,
      closeDrawer,
    }),
    [
      items,
      totalCount,
      subtotalInr,
      stored.includeInstallation,
      installationFeeInr,
      totalInr,
      stored.selectedLocality,
      isDrawerOpen,
      hasOpenedDrawer,
      hydrated,
      addItem,
      removeItem,
      updateQuantity,
      setIncludeInstallation,
      setSelectedLocality,
      clearCart,
      openDrawer,
      closeDrawer,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
