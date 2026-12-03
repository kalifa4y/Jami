import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { CATALOG_PRODUCTS } from "@/data/products";
import Checkout from "@/pages/Checkout";
import Confirmation from "@/pages/Confirmation";
import Products from "@/pages/Products";
import { useStore } from "@/store";

describe("Checkout -> Confirmation flow", () => {
  beforeEach(() => {
    useStore.setState({
      products: CATALOG_PRODUCTS,
      cart: [{ product: CATALOG_PRODUCTS[0], quantity: 2 }],
      cartOpen: false,
      orders: [],
    });
  });

  it("navigates to /confirmation instead of redirecting to /produits on submit", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={["/checkout"]}>
        <Routes>
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/produits" element={<Products />} />
        </Routes>
      </MemoryRouter>
    );

    await user.type(screen.getByLabelText(/Nom complet/i), "Mariam Diallo");
    await user.type(screen.getByLabelText(/Numéro de téléphone/i), "70 11 22 33");
    await user.click(
      screen.getByRole("button", { name: /Simuler la confirmation/i })
    );

    expect(
      await screen.findByText(/Commande simulée avec succès/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Mariam Diallo/i)).toBeInTheDocument();
    expect(screen.getByText(/70-00-00-00/i)).toBeInTheDocument();
    expect(screen.queryByText(/Nos produits/i)).not.toBeInTheDocument();
  });
});
