import { create } from "zustand";

const DELIVERY_FEE = 500;

export const useCartStore = create((set, get) => ({
  items: [
    // { id, name, price, qty, restaurantId }
  ],

  addToCart: (menuItem) => {
    set((state) => {
      const existing = state.items.find((i) => i.id === menuItem.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === menuItem.id ? { ...i, qty: i.qty + 1 } : i
          ),
        };
      } else {
        return {
          items: [
            ...state.items,
            {
              id: menuItem.id,
              name: menuItem.name,
              price: menuItem.price, // number in naira
              qty: 1,
              restaurantId: menuItem.restaurantId,
            },
          ],
        };
      }
    });
  },

  incrementQty: (itemId) => {
    set((state) => ({
      items: state.items.map((i) =>
        i.id === itemId ? { ...i, qty: i.qty + 1 } : i
      ),
    }));
  },

  decrementQty: (itemId) => {
    set((state) => ({
      items: state.items
        .map((i) =>
          i.id === itemId ? { ...i, qty: i.qty - 1 } : i
        )
        .filter((i) => i.qty > 0),
    }));
  },

  removeFromCart: (itemId) => {
    set((state) => ({
      items: state.items.filter((i) => i.id !== itemId),
    }));
  },

  clearCart: () => {
    set({ items: [] });
  },

  totals: () => {
    const { items } = get();
    const subtotal = items.reduce(
      (sum, i) => sum + i.price * i.qty,
      0
    );
    const deliveryFee = items.length > 0 ? DELIVERY_FEE : 0;
    const total = subtotal + deliveryFee;
    return { subtotal, deliveryFee, total };
  },
}));
