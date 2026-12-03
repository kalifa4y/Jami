import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { CATALOG_PRODUCTS } from "@/data/products";
import Products from "@/pages/Products";
import { useStore } from "@/store";

describe("Products page URL category sync and search", () => {
  beforeEach(() => {
    useStore.setState({
      products: CATALOG_PRODUCTS,
      cart: [],
      cartOpen: false,
      orders: [],
    });
  });

  it("filters products based on ?categorie=jewelry query param and search input", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={["/produits?categorie=jewelry"]}>
        <Routes>
          <Route path="/produits" element={<Products />} />
        </Routes>
      </MemoryRouter>
    );

    expect(
      screen.getByText("Bracelet tressé traditionnel")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Boucles d'oreilles spirales")
    ).toBeInTheDocument();
    expect(
      screen.queryByText("Rouge à lèvres doré")
    ).not.toBeInTheDocument();

    const searchInput = screen.getByLabelText("Rechercher un produit");
    await user.type(searchInput, "spirales");

    expect(
      screen.getByText("Boucles d'oreilles spirales")
    ).toBeInTheDocument();
    expect(
      screen.queryByText("Bracelet tressé traditionnel")
    ).not.toBeInTheDocument();
  });
});
