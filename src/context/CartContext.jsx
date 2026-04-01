import { createContext, useContext, useReducer } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.find(item => item.id === action.payload.id && item.selectedSize === action.payload.selectedSize);
      if (existing) {
        return state.map(item =>
          item.id === action.payload.id && item.selectedSize === action.payload.selectedSize
            ? { ...item, quantity: item.quantity + (action.payload.quantity || 1) }
            : item
        );
      }
      return [...state, { ...action.payload, quantity: action.payload.quantity || 1 }];
    }
    case 'REMOVE_FROM_CART':
      return state.filter(item => !(item.id === action.payload.id && item.selectedSize === action.payload.selectedSize));
    case 'UPDATE_QUANTITY':
      return state.map(item =>
        item.id === action.payload.id && item.selectedSize === action.payload.selectedSize
          ? { ...item, quantity: Math.max(1, action.payload.quantity) }
          : item
      );
    case 'CLEAR_CART':
      return [];
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, []);

  const addToCart = (product, selectedSize = product.sizes?.[0], quantity = 1) => {
    dispatch({ type: 'ADD_TO_CART', payload: { ...product, selectedSize, quantity } });
    toast.success(`${product.name} added to cart`, {
      icon: '🛍️',
      style: { fontFamily: 'Jost, sans-serif', fontSize: '13px' }
    });
  };

  const removeFromCart = (id, selectedSize) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: { id, selectedSize } });
    toast.error('Item removed from cart', {
      style: { fontFamily: 'Jost, sans-serif', fontSize: '13px' }
    });
  };

  const updateQuantity = (id, selectedSize, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, selectedSize, quantity } });
  };

  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
