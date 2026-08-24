import { create } from 'zustand';
import { CartItem, Product, Coupon } from '../types';
import { SAMPLE_COUPONS } from '../data/initialProducts';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  appliedCoupon: Coupon | null;
  
  // Drawer controls
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  
  // Cart Actions
  addItem: (product: Product, quantity?: number, selectedColor?: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  
  // Coupon Actions
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  
  // Computed values
  getSubtotal: () => number;
  getDiscount: () => number;
  getShipping: () => number;
  getTotal: () => number;
  getTotalItems: () => number;
  getFreeShippingProgress: () => { threshold: number; remaining: number; percentage: number };
}

const FREE_SHIPPING_THRESHOLD = 299.00;
const FLAT_SHIPPING_COST = 29.90;

export const useCartStore = create<CartState>((set, get) => {
  const getInitialCart = (): CartItem[] => {
    try {
      const saved = localStorage.getItem('nexus_cart');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to parse cart storage:', e);
    }
    return [];
  };

  const saveCart = (items: CartItem[]) => {
    try {
      localStorage.setItem('nexus_cart', JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save cart storage:', e);
    }
  };

  return {
    items: getInitialCart(),
    isOpen: false,
    appliedCoupon: null,

    openCart: () => set({ isOpen: true }),
    closeCart: () => set({ isOpen: false }),
    toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

    addItem: (product, quantity = 1, selectedColor) => {
      const { items } = get();
      const existingIndex = items.findIndex(
        (item) => item.product.id === product.id && item.selectedColor === selectedColor
      );

      let newItems: CartItem[];
      if (existingIndex > -1) {
        newItems = items.map((item, idx) => {
          if (idx === existingIndex) {
            const newQty = Math.min(item.quantity + quantity, product.stock);
            return { ...item, quantity: newQty };
          }
          return item;
        });
      } else {
        newItems = [...items, { product, quantity: Math.min(quantity, product.stock), selectedColor }];
      }

      saveCart(newItems);
      set({ items: newItems, isOpen: true });
    },

    removeItem: (productId) => {
      const newItems = get().items.filter((item) => item.product.id !== productId);
      saveCart(newItems);
      set({ items: newItems });
    },

    updateQuantity: (productId, quantity) => {
      if (quantity <= 0) {
        get().removeItem(productId);
        return;
      }

      const newItems = get().items.map((item) => {
        if (item.product.id === productId) {
          const maxStock = item.product.stock;
          return { ...item, quantity: Math.min(quantity, maxStock) };
        }
        return item;
      });

      saveCart(newItems);
      set({ items: newItems });
    },

    clearCart: () => {
      saveCart([]);
      set({ items: [], appliedCoupon: null });
    },

    applyCoupon: (code) => {
      const cleanCode = code.trim().toUpperCase();
      const foundCoupon = SAMPLE_COUPONS.find((c) => c.code === cleanCode);

      if (!foundCoupon) {
        return { success: false, message: 'Cupom inválido ou expirado.' };
      }

      const subtotal = get().getSubtotal();
      if (foundCoupon.minSpend && subtotal < foundCoupon.minSpend) {
        return {
          success: false,
          message: `Este cupom é válido apenas para compras acima de R$ ${foundCoupon.minSpend.toFixed(2)}.`
        };
      }

      set({ appliedCoupon: foundCoupon });
      return {
        success: true,
        message: `Cupom ${foundCoupon.code} aplicado com sucesso! (-${foundCoupon.discountPercentage}%)`
      };
    },

    removeCoupon: () => {
      set({ appliedCoupon: null });
    },

    getSubtotal: () => {
      return get().items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );
    },

    getDiscount: () => {
      const { appliedCoupon } = get();
      if (!appliedCoupon) return 0;
      const subtotal = get().getSubtotal();
      return (subtotal * appliedCoupon.discountPercentage) / 100;
    },

    getShipping: () => {
      const subtotal = get().getSubtotal();
      if (subtotal === 0) return 0;
      if (subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
      return FLAT_SHIPPING_COST;
    },

    getTotal: () => {
      const subtotal = get().getSubtotal();
      if (subtotal === 0) return 0;
      const discount = get().getDiscount();
      const shipping = get().getShipping();
      return Math.max(0, subtotal - discount + shipping);
    },

    getTotalItems: () => {
      return get().items.reduce((sum, item) => sum + item.quantity, 0);
    },

    getFreeShippingProgress: () => {
      const subtotal = get().getSubtotal();
      const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
      const percentage = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
      return {
        threshold: FREE_SHIPPING_THRESHOLD,
        remaining,
        percentage
      };
    }
  };
});
