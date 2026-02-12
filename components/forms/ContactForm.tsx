"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import type { ContactFormValues } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

const contactSchema = z.object({
  name: z.string().min(2, "Vul je naam in."),
  email: z.email("Vul een geldig e-mailadres in."),
  phone: z.string().optional(),
  message: z.string().min(10, "Schrijf een bericht van minstens 10 tekens."),
});

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    toast.success("Bericht verzonden", {
      description: "We antwoorden zo snel mogelijk.",
    });
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8"
    >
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
        <span>Telefoon (optioneel)</span>
        <Input type="tel" placeholder="+31 ..." {...register("phone")} />
      </label>
      <label className="space-y-2 text-sm">
        <span>Bericht</span>
        <Textarea rows={6} placeholder="Hoe kunnen we helpen?" {...register("message")} />
        {errors.message ? <p className="text-xs text-red-300">{errors.message.message}</p> : null}
      </label>
      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isSubmitting ? "Verzenden..." : "Verstuur Bericht"}
      </Button>
    </form>
  );
}
