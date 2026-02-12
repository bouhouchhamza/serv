"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Minus, Plus, Trash2, X } from "lucide-react";
import type { CartItem, Product } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils/formatPrice";

export interface CartDrawerProps {
  items: CartItem[];
  productsById: Record<string, Product>;
  onInc: (id: string) => void;
  onDec: (id: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({
  items,
  productsById,
  onInc,
  onDec,
  onRemove,
  onClear,
  open,
  onClose,
}: CartDrawerProps) {
  const subtotal = items.reduce((total, item) => {
    const product = productsById[item.productId];
    if (!product) {
      return total;
    }

    return total + product.price * item.quantity;
  }, 0);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed top-0 right-0 z-50 flex h-full w-full max-w-md flex-col border-l border-[var(--border)] bg-[var(--bg)]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
              <p className="text-lg font-semibold">Winkelmand</p>
              <button onClick={onClose} className="rounded-full p-2 hover:bg-white/5" aria-label="Sluiten">
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {items.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[var(--border)] p-6 text-center text-sm text-[var(--muted)]">
                  Je winkelmand is nog leeg.
                </div>
              ) : (
                items.map((item) => {
                  const product = productsById[item.productId];
                  if (!product) {
                    return null;
                  }

                  return (
                    <div
                      key={item.productId}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3"
                    >
                      <div className="flex gap-3">
                        <div className="relative h-16 w-16 overflow-hidden rounded-lg">
                          <Image src={product.image} alt={product.title} fill className="object-cover" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <p className="text-sm font-semibold leading-tight">{product.title}</p>
                          <Badge tone="muted">{formatPrice(product.price)}</Badge>
                        </div>
                        <button
                          onClick={() => onRemove(item.productId)}
                          className="self-start rounded-full p-1.5 text-[var(--muted)] hover:bg-white/5 hover:text-white"
                          aria-label={`Verwijder ${product.title}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <div className="mt-3 flex items-center gap-2">
                        <button
                          onClick={() => onDec(item.productId)}
                          className="rounded-lg border border-[var(--border)] p-1.5 hover:border-[var(--accent)]"
                          aria-label="Aantal verminderen"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <button
                          onClick={() => onInc(item.productId)}
                          className="rounded-lg border border-[var(--border)] p-1.5 hover:border-[var(--accent)]"
                          aria-label="Aantal verhogen"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="space-y-3 border-t border-[var(--border)] p-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--muted)]">Subtotaal</span>
                <span className="text-lg font-semibold">{formatPrice(subtotal)}</span>
              </div>
              <Button variant="outline" onClick={onClear} disabled={items.length === 0}>
                Winkelmand legen
              </Button>
              <Button disabled className="w-full">
                Afrekenen (Frontend demo)
              </Button>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
