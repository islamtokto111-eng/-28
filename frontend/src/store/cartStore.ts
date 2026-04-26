import { create } from 'zustand';

export interface Pizza {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export interface CartItem extends Pizza {
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (pizza: Pizza) => void;
  removeItem: (pizzaId: string) => void;
  clearCart: () => void;
  getTotal: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  addItem: (pizza) => set((state) => {
    const existing = state.items.find(i => i.id === pizza.id);
    if (existing) {
      return { items: state.items.map(i => i.id === pizza.id ? { ...i, quantity: i.quantity + 1 } : i) };
    }
    return { items: [...state.items, { ...pizza, quantity: 1 }] };
  }),
  removeItem: (pizzaId) => set((state) => {
    const existing = state.items.find(i => i.id === pizzaId);
    if (existing && existing.quantity > 1) {
      return { items: state.items.map(i => i.id === pizzaId ? { ...i, quantity: i.quantity - 1 } : i) };
    }
    return { items: state.items.filter(i => i.id !== pizzaId) };
  }),
  clearCart: () => set({ items: [] }),
  getTotal: () => get().items.reduce((total, item) => total + (item.price * item.quantity), 0)
}));
