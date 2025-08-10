// src/context/CartContext.js
import React, { createContext, useContext, useReducer } from 'react';

const CartContext = createContext();

const initialState = { items: [] };

function reducer(state, action) {
  switch (action.type) {
    case 'ADD':
      {
        const item = action.payload;
        const exists = state.items.find(i => i.id === item.id);
        if (exists) {
          return {
            ...state,
            items: state.items.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)
          };
        }
        return { ...state, items: [...state.items, { ...item, quantity: 1 }] };
      }
    case 'INCREMENT':
      return {
        ...state,
        items: state.items.map(i => i.id === action.payload ? { ...i, quantity: i.quantity + 1 } : i)
      };
    case 'DECREMENT':
      return {
        ...state,
        items: state.items
          .map(i => i.id === action.payload ? { ...i, quantity: i.quantity - 1 } : i)
          .filter(i => i.quantity > 0)
      };
    case 'REMOVE':
      return { ...state, items: state.items.filter(i => i.id !== action.payload) };
    case 'CLEAR':
      return initialState;
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const addToCart = (product) => dispatch({ type: 'ADD', payload: product });
  const increment = (id) => dispatch({ type: 'INCREMENT', payload: id });
  const decrement = (id) => dispatch({ type: 'DECREMENT', payload: id });
  const remove = (id) => dispatch({ type: 'REMOVE', payload: id });
  const clear = () => dispatch({ type: 'CLEAR' });

  const total = state.items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items: state.items, addToCart, increment, decrement, remove, clear, total }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
