"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import type { ApplianceType, BookingFormValues } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";

const applianceTypes: ApplianceType[] = [
  "Wasmachine",
  "Koelkast",
  "Oven",
  "Vaatwasser",
  "Droger",
  "Overig",
];

const bookingSchema = z.object({
  name: z.string().min(2, "Vul je naam in."),
  email: z.email("Vul een geldig e-mailadres in."),
  phone: z.string().min(8, "Vul een geldig telefoonnummer in."),
  applianceType: z.enum(applianceTypes),
  brand: z.string().min(2, "Vul het merk in."),
  description: z.string().min(10, "Geef een korte beschrijving van het probleem."),
});

export function BookingForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      applianceType: "Wasmachine",
    },
  });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 450));
    toast.success("Aanvraag verstuurd", {
      description: "We nemen zo snel mogelijk contact met je op.",
    });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm">
          <span>Naam</span>
          <Input placeholder="Voor- en achternaam" {...register("name")} />
          {errors.name ? <p className="text-xs text-red-300">{errors.name.message}</p> : null}
        </label>
        <label className="space-y-2 text-sm">
          <span>E-mail</span>
          <Input type="email" placeholder="naam@email.nl" {...register("email")} />
          {errors.email ? <p className="text-xs text-red-300">{errors.email.message}</p> : null}
        </label>
        <label className="space-y-2 text-sm">
          <span>Telefoon</span>
          <Input type="tel" placeholder="+31 ..." {...register("phone")} />
          {errors.phone ? <p className="text-xs text-red-300">{errors.phone.message}</p> : null}
        </label>
        <label className="space-y-2 text-sm">
          <span>Type apparaat</span>
          <Select {...register("applianceType")}>
            {applianceTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Select>
          {errors.applianceType ? <p className="text-xs text-red-300">{errors.applianceType.message}</p> : null}
        </label>
      </div>
      <label className="space-y-2 text-sm">
        <span>Merk</span>
        <Input placeholder="Bijv. Beko" {...register("brand")} />
        {errors.brand ? <p className="text-xs text-red-300">{errors.brand.message}</p> : null}
      </label>
      <label className="space-y-2 text-sm">
        <span>Beschrijving van het probleem</span>
        <Textarea rows={5} placeholder="Beschrijf de storing zo duidelijk mogelijk..." {...register("description")} />
        {errors.description ? <p className="text-xs text-red-300">{errors.description.message}</p> : null}
      </label>
      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isSubmitting ? "Verzenden..." : "Verstuur Aanvraag"}
      </Button>
    </form>
  );
}
