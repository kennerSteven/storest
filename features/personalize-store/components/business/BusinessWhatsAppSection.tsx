"use client";

import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { Input } from "@/components/ui/forms/Input";
import type { BusinessInfoFormValues } from "@/schemas";

export interface BusinessWhatsAppSectionProps {
  register: UseFormRegister<BusinessInfoFormValues>;
  errors: FieldErrors<BusinessInfoFormValues>;
}

function PhoneIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-4 shrink-0 text-black"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function BusinessWhatsAppSection({
  register,
  errors,
}: BusinessWhatsAppSectionProps) {
  return (
    <div className="space-y-4 border-t border-neutral-200 pt-6">
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
          WhatsApp para recibir pedidos
        </h2>
        <div className="mt-2 flex items-start gap-2.5 rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs text-neutral-700">
          <PhoneIcon />
          <p>
            <strong>Importante:</strong> a este número llegarán automáticamente
            los pedidos que armen tus clientes desde tu carta digital (incluye el
            código de país, ej. <code>+57</code>).
          </p>
        </div>
      </div>

      <Input
        label="Número de WhatsApp"
        type="tel"
        placeholder="Ej. +57 300 123 4567"
        register={register("whatsapp")}
        error={errors.whatsapp?.message}
      />
    </div>
  );
}
