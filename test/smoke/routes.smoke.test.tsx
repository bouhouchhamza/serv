import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import HomePage from "@/app/page";
import BookingPage from "@/app/booking/page";
import ShopPage from "@/app/shop/page";
import AboutPage from "@/app/about/page";
import ContactPage from "@/app/contact/page";

vi.mock("@/components/three/SceneCanvas", () => ({
  default: () => <div data-testid="scene-canvas" />,
}));

describe("Routes smoke", () => {
  it("renders home route", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", {
        name: /premium herstelling van huishoudtoestellen, zonder gedoe./i,
      }),
    ).toBeInTheDocument();
  });

  it("renders booking route", () => {
    render(<BookingPage />);
    expect(
      screen.getByRole("heading", { name: /plan je herstelling in/i }),
    ).toBeInTheDocument();
  });

  it("renders shop route", () => {
    render(<ShopPage />);
    expect(
      screen.getByRole("heading", { name: /onderdelen & accessoires/i }),
    ).toBeInTheDocument();
  });

  it("renders about route", () => {
    render(<AboutPage />);
    expect(
      screen.getByRole("heading", { name: /techniek, service en vertrouwen/i }),
    ).toBeInTheDocument();
  });

  it("renders contact route", () => {
    render(<ContactPage />);
    expect(
      screen.getByRole("heading", { name: /we helpen je snel verder/i }),
    ).toBeInTheDocument();
  });
});
