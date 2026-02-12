"use client";

import { useMemo, useState } from "react";
import { Container } from "@/components/layout/Container";
import { CartButton } from "@/components/shop/CartButton";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { ShopToolbar } from "@/components/shop/ShopToolbar";
import { PageTransition } from "@/components/motion/PageTransition";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useProductFilters } from "@/hooks/useProductFilters";
import { useSessionCart } from "@/hooks/useSessionCart";
import { products } from "@/lib/data/products";

export default function ShopPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Alle");
  const [cartOpen, setCartOpen] = useState(false);

  const filteredProducts = useProductFilters(products, query, category);
  const cart = useSessionCart();

  const productsById = useMemo(
    () => Object.fromEntries(products.map((product) => [product.id, product])),
    [],
  );

  const handleAdd = (productId: string) => {
    cart.add(productId);
    setCartOpen(true);
  };

  return (
    <PageTransition>
      <section className="py-16 md:py-24">
        <Container className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Webshop"
              title="Onderdelen & Accessoires"
              subtitle="Zoek snel het juiste onderdeel voor je toestel en voeg toe aan je winkelmand."
            />
            <CartButton count={cart.itemCount} onClick={() => setCartOpen(true)} />
          </div>

          <ShopToolbar
            query={query}
            category={category}
            onQueryChange={setQuery}
            onCategoryChange={setCategory}
          />

          <ProductGrid products={filteredProducts} onAdd={handleAdd} />
        </Container>
      </section>
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart.items}
        productsById={productsById}
        onInc={cart.increment}
        onDec={cart.decrement}
        onRemove={cart.remove}
        onClear={cart.clear}
      />
    </PageTransition>
  );
}
