"use client";

import { useMemo } from "react";
import type { Product } from "@/lib/types";

export function useProductFilters(products: Product[], query: string, category: string) {
  return useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory = category === "Alle" || product.category === category;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        product.title.toLowerCase().includes(normalizedQuery) ||
        product.brand.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [products, query, category]);
}
