import { create } from 'zustand';

const useCartStore = create((set, get) => ({
    cart: [],
    addToCart: (product) => {
        const cart = get().cart;
        const existingItem = cart.find((item) => item.id === product.id);

        if (existingItem) {
            set({
                cart: cart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                ),
            });
        } else {
            set({ cart: [...cart, { ...product, quantity: 1 }] });
        }
    },
    removeFromCart: (productId) => {
        set({
            cart: get().cart.filter((item) => item.id !== productId),
        });
    },
    decrementQuantity: (productId) => {
        const cart = get().cart;
        const existingItem = cart.find((item) => item.id === productId);

        if (existingItem && existingItem.quantity > 1) {
            set({
                cart: cart.map((item) =>
                    item.id === productId
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                ),
            });
        } else {
            get().removeFromCart(productId);
        }
    },
    clearCart: () => set({ cart: [] }),
    getTotalItems: () => get().cart.reduce((total, item) => total + item.quantity, 0),
    getTotalPrice: () =>
        get().cart.reduce((total, item) => total + item.price * item.quantity, 0),
}));

export default useCartStore;
