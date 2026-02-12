import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { ShopToolbar } from "@/components/shop/ShopToolbar";
import { useProductFilters } from "@/hooks/useProductFilters";
import { products } from "@/lib/data/products";

function ShopFilterHarness() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Alle");
  const filteredProducts = useProductFilters(products, query, category);

  return (
    <div>
      <ShopToolbar
        query={query}
        category={category}
        onQueryChange={setQuery}
        onCategoryChange={setCategory}
      />
      <ProductGrid products={filteredProducts} onAdd={() => undefined} />
    </div>
  );
}

describe("Shop filters", () => {
  it("filters by query and category", async () => {
    const user = userEvent.setup();
    render(<ShopFilterHarness />);

    expect(screen.getByText(/afvoerpomp beko wasmachine/i)).toBeInTheDocument();

    await user.type(
      screen.getByPlaceholderText(/zoek op product of merk/i),
      "beko",
    );
    expect(screen.getByText(/waterklep beko/i)).toBeInTheDocument();

    await user.selectOptions(screen.getByDisplayValue(/alle/i), "Filters");
    expect(screen.getByText(/geen producten gevonden/i)).toBeInTheDocument();
  });
});
