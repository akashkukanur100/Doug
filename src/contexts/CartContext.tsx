import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { CartItem, Product } from '../types';
import { products } from '../data/mockData';

interface CartState {
  items: (CartItem & { product: Product })[];
  totalItems: number;
  totalAmount: number;
  appliedCoupon: string | null;
  discount: number;
}

interface CartContextType extends CartState {
  addToCart: (productId: string, quantity?: number, size?: string, color?: string) => void;
  removeFromCart: (productId: string, size?: string, color?: string) => void;
  updateQuantity: (productId: string, quantity: number, size?: string, color?: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => Promise<boolean>;
  removeCoupon: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const cartReducer = (state: CartState, action: any): CartState => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const { productId, quantity, size, color } = action.payload;
      const product = products.find(p => p.id === productId);
      if (!product) return state;

      const existingItemIndex = state.items.findIndex(
        item => item.productId === productId && item.size === size && item.color === color
      );

      let newItems;
      if (existingItemIndex >= 0) {
        newItems = [...state.items];
        newItems[existingItemIndex].quantity += quantity;
      } else {
        const newItem: CartItem & { product: Product } = {
          productId,
          quantity,
          size,
          color,
          price: product.price,
          product
        };
        newItems = [...state.items, newItem];
      }

      const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);
      const totalAmount = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

      return {
        ...state,
        items: newItems,
        totalItems,
        totalAmount
      };
    }

    case 'REMOVE_FROM_CART': {
      const { productId, size, color } = action.payload;
      const newItems = state.items.filter(
        item => !(item.productId === productId && item.size === size && item.color === color)
      );

      const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);
      const totalAmount = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

      return {
        ...state,
        items: newItems,
        totalItems,
        totalAmount
      };
    }

    case 'UPDATE_QUANTITY': {
      const { productId, quantity, size, color } = action.payload;
      const newItems = state.items.map(item => {
        if (item.productId === productId && item.size === size && item.color === color) {
          return { ...item, quantity };
        }
        return item;
      });

      const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);
      const totalAmount = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

      return {
        ...state,
        items: newItems,
        totalItems,
        totalAmount
      };
    }

    case 'CLEAR_CART':
      return {
        ...state,
        items: [],
        totalItems: 0,
        totalAmount: 0,
        appliedCoupon: null,
        discount: 0
      };

    case 'APPLY_COUPON':
      return {
        ...state,
        appliedCoupon: action.payload.code,
        discount: action.payload.discount
      };

    case 'REMOVE_COUPON':
      return {
        ...state,
        appliedCoupon: null,
        discount: 0
      };

    default:
      return state;
  }
};

const initialState: CartState = {
  items: [
    {
      productId: '1',
      quantity: 2,
      size: 'M',
      color: 'Blue',
      price: 299.99,
      product: products[0]
    },
    {
      productId: '3',
      quantity: 1,
      price: 149.99,
      product: products[2]
    }
  ],
  totalItems: 3,
  totalAmount: 749.97,
  appliedCoupon: null,
  discount: 0
};

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addToCart = (productId: string, quantity = 1, size?: string, color?: string) => {
    dispatch({
      type: 'ADD_TO_CART',
      payload: { productId, quantity, size, color }
    });
  };

  const removeFromCart = (productId: string, size?: string, color?: string) => {
    dispatch({
      type: 'REMOVE_FROM_CART',
      payload: { productId, size, color }
    });
  };

  const updateQuantity = (productId: string, quantity: number, size?: string, color?: string) => {
    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: { productId, quantity, size, color }
    });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const applyCoupon = async (code: string): Promise<boolean> => {
    // Mock coupon validation
    const coupons: Record<string, number> = {
      'SAVE10': 10,
      'WELCOME20': 20,
      'FLASH30': 30,
      'PREMIUM15': 15
    };

    await new Promise(resolve => setTimeout(resolve, 1000));

    if (coupons[code]) {
      const discountPercent = coupons[code];
      const discountAmount = (state.totalAmount * discountPercent) / 100;
      dispatch({
        type: 'APPLY_COUPON',
        payload: { code, discount: discountAmount }
      });
      return true;
    }
    return false;
  };

  const removeCoupon = () => {
    dispatch({ type: 'REMOVE_COUPON' });
  };

  return (
    <CartContext.Provider value={{
      ...state,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      applyCoupon,
      removeCoupon
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
