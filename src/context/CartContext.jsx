/**
 * CartContext.jsx
 * Global cart state using useContext + useReducer.
 * Any component can read cart items or dispatch actions.
 */
import { createContext, useContext, useReducer, useCallback } from 'react';

// ── Action types ──────────────────────────────────────────────────────────────
const ADD_ITEM     = 'ADD_ITEM';
const REMOVE_ITEM  = 'REMOVE_ITEM';
const UPDATE_QTY   = 'UPDATE_QTY';
const CLEAR_CART   = 'CLEAR_CART';

// ── Reducer ───────────────────────────────────────────────────────────────────
function cartReducer(state, action) {
  switch (action.type) {
    case ADD_ITEM: {
      const existing = state.find((i) => i.id === action.payload.id);
      if (existing) {
        // Already in cart → increment quantity
        return state.map((i) =>
          i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...state, { ...action.payload, qty: 1 }];
    }
    case REMOVE_ITEM:
      return state.filter((i) => i.id !== action.payload);
    case UPDATE_QTY:
      return state.map((i) =>
        i.id === action.payload.id ? { ...i, qty: Math.max(1, action.payload.qty) } : i
      );
    case CLEAR_CART:
      return [];
    default:
      return state;
  }
}

// ── Context ───────────────────────────────────────────────────────────────────
const CartContext = createContext(null);

// ── Provider ──────────────────────────────────────────────────────────────────
export function CartProvider({ children }) {
  const [cartItems, dispatch] = useReducer(cartReducer, []);

  const addToCart    = useCallback((product) => dispatch({ type: ADD_ITEM,    payload: product }), []);
  const removeItem   = useCallback((id)      => dispatch({ type: REMOVE_ITEM, payload: id }), []);
  const updateQty    = useCallback((id, qty) => dispatch({ type: UPDATE_QTY,  payload: { id, qty } }), []);
  const clearCart    = useCallback(()        => dispatch({ type: CLEAR_CART }), []);

  const totalItems = cartItems.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeItem, updateQty, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

// ── Custom hook for consumers ─────────────────────────────────────────────────
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
