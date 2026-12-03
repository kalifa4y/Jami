import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { DemoBanner } from "@/components/DemoBanner";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

describe("Demo banner compliance & monumental brand", () => {
  it("renders the top demo notice, large JAMI navbar logo, monumental footer, and no theme toggle", () => {
    const { container } = render(
      <MemoryRouter>
        <Navbar />
        <Footer />
      </MemoryRouter>
    );

    expect(
      screen.getByText(/Ceci n'est pas un vrai site/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/C'est juste une démo/i)).toBeInTheDocument();

    const brandLinks = screen.getAllByText("JAMI");
    expect(brandLinks.length).toBeGreaterThanOrEqual(2);

    expect(
      screen.queryByLabelText(/Basculer le thème/i)
    ).not.toBeInTheDocument();

    const html = container.innerHTML;
    expect(html).not.toContain(["73", "38", "67", "43"].join("-"));
    expect(html).not.toContain(["89", "86", "92", "04"].join("-"));
    expect(html).not.toMatch(new RegExp(["lova", "ble"].join(""), "i"));
  });

  it("renders DemoBanner standalone with accessible region role", () => {
    render(<DemoBanner />);
    expect(
      screen.getByRole("region", {
        name: /Avertissement site de démonstration/i,
      })
    ).toBeInTheDocument();
  });
});
