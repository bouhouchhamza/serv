"use client";

import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface CartButtonProps {
  count: number;
  onClick: () => void;
}

export function CartButton({ count, onClick }: CartButtonProps) {
  return (
    <Button variant="outline" onClick={onClick} className="gap-2">
      <ShoppingCart size={16} />
      Winkelmand
      <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[var(--accent)]/15 px-2 text-xs text-[var(--accent)]">
        {count}
      </span>
    </Button>
  );
}
