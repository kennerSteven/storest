"use client";

import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { Button } from "@/components/ui/forms/Button";
import { ImageUpload } from "@/components/ui/forms/ImageUpload";
import { Input } from "@/components/ui/forms/Input";
import { Textarea } from "@/components/ui/forms/Textarea";
import type { BusinessInfoFormValues } from "@/schemas";

export interface BusinessGeneralSectionProps {
  register: UseFormRegister<BusinessInfoFormValues>;
  errors: FieldErrors<BusinessInfoFormValues>;
  initialLogoUrl?: string;
  onLogoChange: (file: File | null) => void;
  addresses: string[];
  canAddMoreAddresses: boolean;
  onAddressChange: (index: number, value: string) => void;
  onAddAddress: () => void;
  onRemoveAddress: (index: number) => void;
}

function PlusIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}

function TrashIcon() {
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
      className="size-4"
    >
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    </svg>
  );
}

export function BusinessGeneralSection({
  register,
  errors,
  initialLogoUrl,
  onLogoChange,
  addresses,
  canAddMoreAddresses,
  onAddressChange,
  onAddAddress,
  onRemoveAddress,
}: BusinessGeneralSectionProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
          Datos generales
        </h2>

        <ImageUpload
          label="Logo del negocio"
          helperText="PNG, JPG o WEBP (máx. 2 MB)"
          maxSizeMB={2}
          defaultPreviewUrl={initialLogoUrl}
          onChange={onLogoChange}
        />

        <Input
          label="Nombre del negocio"
          placeholder="Ej. Nicos Hamburger"
          register={register("nameStore")}
          error={errors.nameStore?.message}
        />

        <Textarea
          label="Descripción del negocio"
          placeholder="Cuéntale brevemente a tus clientes qué ofreces"
          rows={3}
          register={register("description")}
          error={errors.description?.message}
        />
      </div>

      <div className="space-y-4 border-t border-neutral-200 pt-6">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Direcciones y sucursales
          </h2>
          <p className="mt-1 text-xs text-neutral-500">
            Puedes agregar hasta 3 direcciones en caso de tener varias
            sucursales.
          </p>
        </div>

        <div className="space-y-3">
          {addresses.map((address, index) => (
            <div key={index} className="flex items-end gap-2">
              <div className="flex-1">
                <Input
                  label={
                    index === 0 ? "Dirección principal" : `Sucursal ${index + 1}`
                  }
                  placeholder="Ej. Calle 45 #12-30"
                  value={address}
                  onChange={(e) => onAddressChange(index, e.target.value)}
                />
              </div>

              {addresses.length > 1 && (
                <button
                  type="button"
                  onClick={() => onRemoveAddress(index)}
                  aria-label={`Eliminar sucursal ${index + 1}`}
                  className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-500 transition-colors duration-150 hover:border-black hover:text-black"
                >
                  <TrashIcon />
                </button>
              )}
            </div>
          ))}
        </div>

        {canAddMoreAddresses && (
          <Button
            type="button"
            variant="outline"
            label="Agregar otra sucursal"
            icon={<PlusIcon />}
            onClick={onAddAddress}
          />
        )}
      </div>
    </div>
  );
}
