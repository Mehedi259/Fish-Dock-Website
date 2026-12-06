import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, CartItem } from '@/types';
import { CUTTING_OPTIONS } from '@/lib/constants';

interface CartState {
  items: CartItem[];
  wishlistIds: string[];
  deliveryArea: string;
  setDeliveryArea: (area: string) => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  addItem: (product: Product, quantity?: number, cuttingInstruction?: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  updateCutting: (productId: string, instruction: string) => void;
  clearCart: () => void;
  getIndicativeSubtotal: () => number;
  getTotalCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      wishlistIds: [],
      deliveryArea: 'Mirpur, Dhaka',
      setDeliveryArea: (area: string) => set({ deliveryArea: area }),

      toggleWishlist: (productId: string) => {
        const current = get().wishlistIds || [];
        const exists = current.includes(productId);
        set({
          wishlistIds: exists
            ? current.filter((id) => id !== productId)
            : [...current, productId],
        });
      },

      isWishlisted: (productId: string) => {
        return (get().wishlistIds || []).includes(productId);
      },

      addItem: (product: Product, quantity = 1, cuttingInstruction = CUTTING_OPTIONS[0]) => {
        const { items } = get();
        const existingIndex = items.findIndex((i) => i.product.id === product.id);
        const price = typeof product.base_price === 'string' ? parseFloat(product.base_price) : product.base_price;

        if (existingIndex > -1) {
          const updated = [...items];
          const newQty = updated[existingIndex].quantity + quantity;
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: Math.max(0.1, Math.round(newQty * 100) / 100),
          };
          set({ items: updated });
        } else {
          set({
            items: [
              ...items,
              {
                product,
                quantity: Math.max(0.1, quantity),
                cutting_instruction: cuttingInstruction,
                indicative_unit_price: price || 0,
              },
            ],
          });
        }
      },

      removeItem: (productId: string) => {
        set({ items: get().items.filter((i) => i.product.id !== productId) });
      },

      updateQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.product.id === productId
              ? { ...i, quantity: Math.round(quantity * 100) / 100 }
              : i
          ),
        });
      },

      updateCutting: (productId: string, instruction: string) => {
        set({
          items: get().items.map((i) =>
            i.product.id === productId
              ? { ...i, cutting_instruction: instruction }
              : i
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      getIndicativeSubtotal: () => {
        return get().items.reduce((sum, item) => {
          const price = typeof item.product.base_price === 'string'
            ? parseFloat(item.product.base_price)
            : item.product.base_price;
          return sum + (price || 0) * item.quantity;
        }, 0);
      },

      getTotalCount: () => {
        return get().items.reduce((count) => count + 1, 0);
      },
    }),
    {
      name: 'fish-dock-cart-storage',
    }
  )
);
