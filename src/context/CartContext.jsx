import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { products } from "../data/products";

const STORAGE_KEY = "kora-cart-v1";
const FREE_SHIP_THRESHOLD = 999;
const MAX_QTY = 10;

const PRODUCT_MAP = new Map(products.map((p) => [p.id, p]));

const EMPTY_CART = { items: [] };

export function sanitizeCartState(raw) {
  if (!raw || typeof raw !== "object" || !Array.isArray(raw.items)) {
    return EMPTY_CART;
  }

  const seen = new Set();
  const validItems = [];

  for (const entry of raw.items) {
    if (!entry || typeof entry !== "object") continue;
    const { id, qty } = entry;
    if (typeof id !== "string" || !PRODUCT_MAP.has(id) || seen.has(id)) {
      continue;
    }
    if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) {
      continue;
    }
    seen.add(id);
    validItems.push({ id, qty });
  }

  return { items: validItems };
}

function loadCartFromStorage() {
  try {
    const serialized = window.localStorage.getItem(STORAGE_KEY);
    if (!serialized) return EMPTY_CART;
    const parsed = JSON.parse(serialized);
    return sanitizeCartState(parsed);
  } catch {
    return EMPTY_CART;
  }
}

export function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const id = action.id;
      if (!PRODUCT_MAP.has(id)) return state;
      const existing = state.items.find((item) => item.id === id);
      if (existing) {
        if (existing.qty >= MAX_QTY) return state;
        return {
          items: state.items.map((item) =>
            item.id === id
              ? { ...item, qty: Math.min(MAX_QTY, item.qty + 1) }
              : item
          ),
        };
      }
      return { items: [...state.items, { id, qty: 1 }] };
    }

    case "INCREMENT": {
      return {
        items: state.items.map((item) =>
          item.id === action.id
            ? { ...item, qty: Math.min(MAX_QTY, item.qty + 1) }
            : item
        ),
      };
    }

    case "DECREMENT": {
      return {
        items: state.items
          .map((item) =>
            item.id === action.id ? { ...item, qty: item.qty - 1 } : item
          )
          .filter((item) => item.qty > 0),
      };
    }

    case "REMOVE": {
      return {
        items: state.items.filter((item) => item.id !== action.id),
      };
    }

    case "CLEAR": {
      return EMPTY_CART;
    }

    case "HYDRATE": {
      return sanitizeCartState(action.payload);
    }

    default:
      return state;
  }
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(
    cartReducer,
    undefined,
    loadCartFromStorage
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors (e.g., private browsing / quota exceeded)
    }
  }, [state]);

  const derived = useMemo(() => {
    const lines = state.items
      .map((item) => {
        const product = PRODUCT_MAP.get(item.id);
        if (!product) return null;
        return {
          ...product,
          qty: item.qty,
          lineTotal: product.price * item.qty,
        };
      })
      .filter(Boolean);

    const count = lines.reduce((sum, line) => sum + line.qty, 0);
    const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
    const remainingForFreeShip = Math.max(0, FREE_SHIP_THRESHOLD - subtotal);

    return {
      items: state.items,
      lines,
      count,
      subtotal,
      remainingForFreeShip,
    };
  }, [state.items]);

  const value = useMemo(
    () => ({
      ...derived,
      dispatch,
      add: (id) => dispatch({ type: "ADD", id }),
      addItem: (id) => dispatch({ type: "ADD", id }),
      incrementItem: (id) => dispatch({ type: "INCREMENT", id }),
      decrementItem: (id) => dispatch({ type: "DECREMENT", id }),
      removeItem: (id) => dispatch({ type: "REMOVE", id }),
      clearCart: () => dispatch({ type: "CLEAR" }),
    }),
    [derived]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
