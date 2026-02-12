import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, beforeEach } from "vitest";
import { useSessionCart } from "@/hooks/useSessionCart";

describe("useSessionCart", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  it("adds and updates cart items", () => {
    const { result } = renderHook(() => useSessionCart());

    act(() => {
      result.current.add("p-01");
      result.current.add("p-01");
      result.current.add("p-02");
    });

    expect(result.current.itemCount).toBe(3);

    act(() => {
      result.current.decrement("p-01");
      result.current.remove("p-02");
    });

    expect(result.current.items).toEqual([{ productId: "p-01", quantity: 1 }]);
  });

  it("restores cart from session storage", async () => {
    window.sessionStorage.setItem(
      "sarra_cart_v1",
      JSON.stringify([{ productId: "p-09", quantity: 2 }]),
    );

    const { result } = renderHook(() => useSessionCart());

    await waitFor(() => {
      expect(result.current.items).toEqual([{ productId: "p-09", quantity: 2 }]);
    });
  });
});
