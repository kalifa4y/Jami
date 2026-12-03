import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CATALOG_PRODUCTS } from "@/data/products";
import { toast } from "@/hooks/use-toast";
import type { CartItem, Order, Product } from "@/types";

export type CreateOrderInput = Omit<Order, "id" | "createdAt">;

interface StoreState {
  products: Product[];
  cart: CartItem[];
  cartOpen: boolean;
  orders: Order[];

  toggleCart: () => void;
  setCartOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity?: number, openSidebar?: boolean) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  addOrder: (order: CreateOrderInput) => Order;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      products: CATALOG_PRODUCTS,
      cart: [],
      cartOpen: false,
      orders: [],

      toggleCart: () => set((state) => ({ cartOpen: !state.cartOpen })),
      setCartOpen: (open) => set({ cartOpen: open }),

      addToCart: (product, quantity = 1, openSidebar = false) =>
        set((state) => {
          const safeAdd = Math.max(1, Math.floor(quantity));
          const existingItem = state.cart.find(
            (item) => item.product.id === product.id
          );

          if (existingItem) {
            const nextQty = Math.min(
              product.stock,
              existingItem.quantity + safeAdd
            );

            if (nextQty === existingItem.quantity) {
              toast({
                title: "Stock maximum atteint",
                description: `${product.name} est limité à ${product.stock} unités dans cette démo.`,
              });
              return { cartOpen: openSidebar || state.cartOpen };
            }

            toast({
              title: "Panier mis à jour",
              description: `${product.name} (${nextQty}) dans votre panier.`,
            });

            return {
              cart: state.cart.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: nextQty }
                  : item
              ),
              cartOpen: openSidebar ? true : state.cartOpen,
            };
          }

          const initialQty = Math.min(product.stock, safeAdd);
          toast({
            title: "Produit ajouté",
            description: `${product.name} a été ajouté à votre panier.`,
          });

          return {
            cart: [...state.cart, { product, quantity: initialQty }],
            cartOpen: openSidebar ? true : state.cartOpen,
          };
        }),

      removeFromCart: (productId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.product.id !== productId),
        })),

      updateQuantity: (productId, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              cart: state.cart.filter((item) => item.product.id !== productId),
            };
          }

          return {
            cart: state.cart.map((item) => {
              if (item.product.id !== productId) return item;
              const clamped = Math.min(item.product.stock, Math.floor(quantity));
              return { ...item, quantity: Math.max(1, clamped) };
            }),
          };
        }),

      clearCart: () => set({ cart: [] }),

      addOrder: (orderInput) => {
        const newOrder: Order = {
          ...orderInput,
          id: `JAMI-${Date.now().toString().slice(-6)}`,
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          orders: [newOrder, ...state.orders],
          cart: [],
          cartOpen: false,
        }));

        return newOrder;
      },
    }),
    {
      name: "jami-portfolio-store",
      partialize: (state) => ({
        cart: state.cart,
        orders: state.orders,
      }),
    }
  )
);
