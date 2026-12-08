"use client";

import Image from "next/image";
import { Button } from "@/components/ui/forms/Button";
import { ImageUpload } from "@/components/ui/forms/ImageUpload";
import { Input } from "@/components/ui/forms/Input";
import { Textarea } from "@/components/ui/forms/Textarea";
import { useInitialDataStoreForm } from "../hooks/useInitialDataStoreForm";
import { InitialDataStoreLoading } from "./InitialDataStoreLoading";

function StoreIcon() {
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
      <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
      <path d="M2 7h20" />
      <path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7" />
    </svg>
  );
}

export function InitialDataStoreForm() {
  const {
    register,
    handleSubmit,
    setValue,
    errors,
    isSubmitting,
    isCreating,
    creatingStoreName,
    serverError,
  } = useInitialDataStoreForm();

  if (isCreating) {
    return (
      <div className="flex w-full justify-center">
        <InitialDataStoreLoading storeName={creatingStoreName} />
      </div>
    );
  }

  return (
    <section className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.25fr]">
      {/* Lado izquierdo: título + texto centrado encima de la imagen */}
      <div className="flex flex-col items-center text-center">
        <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
          Configuración inicial
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-black sm:text-3xl">
          Datos de tu negocio
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-600">
          Completa la información principal para identificar tu establecimiento.
        </p>
        <p className="mt-2 max-w-md text-xs leading-relaxed text-neutral-500">
          Cualquiera de estos datos (incluido el logo y la dirección) podrás
          agregarlos o modificarlos después. Lo único obligatorio por ahora es
          el nombre de tu negocio.
        </p>

        <Image
          src="/images/hamburger-bro.svg"
          alt="Ilustración del negocio"
          width={420}
          height={420}
          className="mt-6 w-full max-w-sm"
          priority
        />
      </div>

      {/* Lado derecho: campos del formulario */}
      <div className="w-full rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {serverError && (
            <p
              role="alert"
              className="rounded-lg border border-black bg-neutral-100 px-3 py-2 text-xs font-medium text-black"
            >
              {serverError}
            </p>
          )}
          <ImageUpload
            label="Logo del negocio"
            helperText="PNG, JPG o WEBP (máx. 2 MB)"
            maxSizeMB={2}
            onChange={(file) => setValue("logo", file)}
            error={errors.logo?.message}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Nombre del negocio o comercio"
              placeholder="Ej. Nicos Hamburger"
              register={register("nameStore")}
              error={errors.nameStore?.message}
            />

            <Input
              label="Dirección de establecimiento (opcional)"
              placeholder="Ej. Calle 45 #12-30"
              register={register("address")}
              error={errors.address?.message}
            />
          </div>

          <Textarea
            label="Indicaciones (opcional)"
            placeholder="Puntos de referencia, piso, local o indicaciones para llegar"
            register={register("indications")}
            error={errors.indications?.message}
          />

          <div className="pt-2">
            <Button
              type="submit"
              variant="normal"
              label={isSubmitting ? "Creando negocio..." : "Crear negocio"}
              icon={<StoreIcon />}
              iconPosition="left"
              disabled={isSubmitting}
              fullWidth
            />
          </div>
        </form>
      </div>
    </section>
  );
}

export default InitialDataStoreForm;
