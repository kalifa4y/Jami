import { beforeEach, describe, expect, it } from "vitest";
import { CATALOG_PRODUCTS } from "@/data/products";
import { useStore } from "@/store";

describe("useStore cart & demo orders", () => {
  beforeEach(() => {
    useStore.setState({
      products: CATALOG_PRODUCTS,
      cart: [],
      cartOpen: false,
      orders: [],
    });
  });

  it("adds items to cart and increments quantity up to product stock", () => {
    const product = CATALOG_PRODUCTS[4]; // stock: 8
    const store = useStore.getState();

    store.addToCart(product, 2);
    expect(useStore.getState().cart).toHaveLength(1);
    expect(useStore.getState().cart[0].quantity).toBe(2);

    store.addToCart(product, 10);
    expect(useStore.getState().cart[0].quantity).toBe(product.stock);
  });

  it("removes item when quantity is updated to 0 or below", () => {
    const product = CATALOG_PRODUCTS[0];
    useStore.getState().addToCart(product, 2);
    useStore.getState().updateQuantity(product.id, 0);

    expect(useStore.getState().cart).toHaveLength(0);
  });

  it("creates a simulated demo order and clears the cart", () => {
    const product = CATALOG_PRODUCTS[0];
    useStore.getState().addToCart(product, 2);

    const created = useStore.getState().addOrder({
      items: useStore.getState().cart,
      total: product.price * 2,
      customerName: "Aminata Traoré",
      customerPhone: "70 00 00 00",
      paymentMethod: "Orange Money",
      status: "pending",
    });

    expect(created.id).toMatch(/^JAMI-/);
    expect(useStore.getState().cart).toHaveLength(0);
    expect(useStore.getState().orders).toHaveLength(1);
  });
});
