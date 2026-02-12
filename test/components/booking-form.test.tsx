import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { BookingForm } from "@/components/forms/BookingForm";
import { toast } from "sonner";

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
  },
}));

describe("BookingForm", () => {
  it("shows validation errors when submitted empty", async () => {
    const user = userEvent.setup();
    render(<BookingForm />);

    await user.click(screen.getByRole("button", { name: /verstuur aanvraag/i }));

    expect(await screen.findByText(/vul je naam in./i)).toBeInTheDocument();
    expect(screen.getByText(/vul een geldig e-mailadres in./i)).toBeInTheDocument();
  });

  it("submits with valid data", async () => {
    const user = userEvent.setup();
    render(<BookingForm />);

    await user.type(screen.getByLabelText(/naam/i), "Test Gebruiker");
    await user.type(screen.getByLabelText(/e-mail/i), "test@example.com");
    await user.type(screen.getByLabelText(/telefoon/i), "+31101234567");
    await user.selectOptions(screen.getByLabelText(/type apparaat/i), "Wasmachine");
    await user.type(screen.getByLabelText(/^merk$/i), "Beko");
    await user.type(
      screen.getByLabelText(/beschrijving van het probleem/i),
      "De wasmachine pompt geen water meer weg.",
    );

    await user.click(screen.getByRole("button", { name: /verstuur aanvraag/i }));

    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith("Aanvraag verstuurd", {
        description: "We nemen zo snel mogelijk contact met je op.",
      });
    });
  });
});
