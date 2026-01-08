import { create } from 'zustand';
import { Product } from './useProducts';

interface CartItem extends Product {
    quantity: number;
}

interface CartState {
    items: CartItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (productId: number) => void;
    clearCart: () => void;
    totalPrice: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
    items: [],

    addToCart: (product) => {
        const currentItems = get().items;
        const existingItem = currentItems.find((item) => item.id === product.id);

        if (existingItem) {
            set({
                items: currentItems.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                ),
            });
        } else {
            set({ items: [...currentItems, { ...product, quantity: 1 }] });
        }
    },

    removeFromCart: (productId) => {
        const currentItems = get().items;
        const existingItem = currentItems.find((item) => item.id === productId);

        if (existingItem && existingItem.quantity > 1) {
            set({
                items: currentItems.map((item) =>
                    item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
                ),
            });
        } else {
            set({ items: currentItems.filter((item) => item.id !== productId) });
        }
    },

    clearCart: () => set({ items: [] }),

    totalPrice: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
    },
}));