"use client";

import { useEffect, useMemo, useState } from "react";
import type { CartItem } from "@/lib/types";
import { readSessionStorage, writeSessionStorage } from "@/lib/utils/storage";

const CART_KEY = "sarra_cart_v1";

export function useSessionCart() {
  const [items, setItems] = useState<CartItem[]>(() =>
    readSessionStorage<CartItem[]>(CART_KEY, []),
  );

  useEffect(() => {
    writeSessionStorage(CART_KEY, items);
  }, [items]);

  const itemCount = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items],
  );

  const add = (productId: string) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (!existing) {
        return [...prev, { productId, quantity: 1 }];
      }

      return prev.map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    });
  };

  const increment = (productId: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  };

  const decrement = (productId: string) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const remove = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  const clear = () => {
    setItems([]);
  };

  return {
    items,
    itemCount,
    add,
    increment,
    decrement,
    remove,
    clear,
  };
}
