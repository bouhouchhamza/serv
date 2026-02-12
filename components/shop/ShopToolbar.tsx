"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import type { ProductCategory } from "@/lib/types";

const categories: Array<"Alle" | ProductCategory> = [
  "Alle",
  "Pompen",
  "Filters",
  "Verwarming",
  "Sensoren",
  "Accessoires",
  "Overig",
];

export interface ShopToolbarProps {
  query: string;
  category: string;
  onQueryChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
}

export function ShopToolbar({
  query,
  category,
  onQueryChange,
  onCategoryChange,
}: ShopToolbarProps) {
  return (
    <div className="grid gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 md:grid-cols-[1fr_220px] md:p-5">
      <label className="relative block">
        <Search size={16} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--muted)]" />
        <Input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Zoek op product of merk..."
          className="pl-9"
        />
      </label>
      <Select value={category} onChange={(event) => onCategoryChange(event.target.value)}>
        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </Select>
    </div>
  );
}
