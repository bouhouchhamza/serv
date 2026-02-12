"use client";

import Image from "next/image";
import type { Product } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils/formatPrice";

export interface ProductCardProps {
  product: Product;
  onAdd: (id: string) => void;
}

export function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-transform duration-300 hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-[var(--border)] bg-black/20">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between gap-3">
          <Badge tone="muted">{product.category}</Badge>
          <Badge tone={product.inStock ? "success" : "muted"}>
            {product.inStock ? "Op voorraad" : "Uitverkocht"}
          </Badge>
        </div>
        <div>
          <h3 className="text-base font-semibold">{product.title}</h3>
          <p className="text-xs text-[var(--muted)]">{product.brand}</p>
        </div>
        <p className="text-sm text-[var(--muted)]">{product.shortDescription}</p>
        <div className="flex items-center justify-between gap-3 pt-2">
          <p className="text-lg font-semibold text-[var(--accent)]">{formatPrice(product.price)}</p>
          <Button
            size="sm"
            onClick={() => onAdd(product.id)}
            disabled={!product.inStock}
            variant={product.inStock ? "primary" : "outline"}
          >
            {product.inStock ? "In winkelmand" : "Niet beschikbaar"}
          </Button>
        </div>
      </div>
    </article>
  );
}
