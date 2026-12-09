"use client";

import { Button } from "@/components/ui/forms/Button";
import { Checkbox } from "@/components/ui/forms/Checkbox";
import { ImageUpload } from "@/components/ui/forms/ImageUpload";
import { Input } from "@/components/ui/forms/Input";
import { Textarea } from "@/components/ui/forms/Textarea";
import { useNewProductForm } from "../hooks/useNewProductForm";
import type {
  NewProductPayload,
  ProductItem,
} from "../types/personalizeStore.types";

export interface NewProductFormProps {
  initialProduct?: ProductItem | null;
  onCancel?: () => void;
  onSuccess?: (payload: NewProductPayload) => void | Promise<void>;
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

export function NewProductForm({
  initialProduct,
  onCancel,
  onSuccess,
}: NewProductFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    errors,
    isSubmitting,
    isEditing,
    initialImageUrl,
    isExtrasOpen,
    handleToggleExtras,
    isAddingExtra,
    handleOpenAddingExtra,
    handleCancelAddingExtra,
    draftExtra,
    setDraftExtra,
    draftError,
    additionalFields,
    handleConfirmExtra,
    handleRemoveExtra,
  } = useNewProductForm(onSuccess, initialProduct);

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <ImageUpload
        label="Imagen del producto"
        helperText="PNG, JPG o WEBP (máx. 2 MB)"
        maxSizeMB={2}
        defaultPreviewUrl={initialImageUrl}
        onChange={(file) => setValue("image", file)}
        error={errors.image?.message}
      />

      <Input
        label="Nombre del producto"
        placeholder="Ej. Hamburguesa Doble"
        register={register("name")}
        error={errors.name?.message}
      />

      <Textarea
        label="Descripción del producto"
        placeholder="Ingredientes, tamaño o detalles del producto"
        rows={2}
        register={register("description")}
        error={errors.description?.message}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Precio"
          type="number"
          placeholder="Ej. 18000"
          register={register("price")}
          error={errors.price?.message}
        />

        <Input
          label="Cantidad inicial / stock (opcional)"
          type="number"
          placeholder="Ej. 20"
          register={register("initialStock")}
          error={errors.initialStock?.message}
        />
      </div>

      {/* Sección de adicionales controlada con useOpen */}
      <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
        <Checkbox
          label="Permitir adicional de productos"
          checked={isExtrasOpen}
          onChange={handleToggleExtras}
        />

        {isExtrasOpen && (
          <div className="mt-4 space-y-3 border-t border-neutral-200 pt-4">
            {/* Lista de adicionales ya agregados */}
            {additionalFields.length > 0 && (
              <ul className="space-y-2">
                {additionalFields.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-black">
                        {item.name}
                      </p>
                      <p className="text-xs text-neutral-500">
                        + ${item.price.toLocaleString("es-CO")}
                        {item.maxQuantity ? ` · Máx. ${item.maxQuantity} uds` : ""}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemoveExtra(item.id)}
                      aria-label={`Eliminar ${item.name}`}
                      className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-neutral-500 transition-colors duration-150 hover:bg-neutral-100 hover:text-black"
                    >
                      <TrashIcon />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {/* Formulario temporal para agregar un nuevo adicional */}
            {isAddingExtra ? (
              <div className="space-y-3 rounded-lg border border-neutral-200 bg-white p-3">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_110px_110px]">
                  <Input
                    placeholder="Ej. Adicional de carne"
                    value={draftExtra.name}
                    onChange={(e) =>
                      setDraftExtra((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }))
                    }
                  />
                  <Input
                    type="number"
                    placeholder="Precio"
                    value={draftExtra.price}
                    onChange={(e) =>
                      setDraftExtra((prev) => ({
                        ...prev,
                        price: e.target.value,
                      }))
                    }
                  />
                  <Input
                    type="number"
                    placeholder="Máx. uds"
                    value={draftExtra.maxQuantity}
                    onChange={(e) =>
                      setDraftExtra((prev) => ({
                        ...prev,
                        maxQuantity: e.target.value,
                      }))
                    }
                  />
                </div>

                {draftError && (
                  <p role="alert" className="text-xs font-medium text-black">
                    {draftError}
                  </p>
                )}

                <div className="flex items-center justify-end gap-2">
                  <Button
                    type="button"
                    variant="hypertext"
                    label="Cancelar"
                    onClick={handleCancelAddingExtra}
                  />
                  <Button
                    type="button"
                    variant="normal"
                    label="Añadir"
                    onClick={handleConfirmExtra}
                  />
                </div>
              </div>
            ) : (
              <Button
                type="button"
                variant="outline"
                label="Agregar otro adicional"
                icon={<PlusIcon />}
                onClick={handleOpenAddingExtra}
              />
            )}
          </div>
        )}
      </div>

      <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:items-center sm:justify-end sm:gap-3">
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            label="Cancelar"
            onClick={onCancel}
            className="w-full sm:w-auto"
          />
        )}
        <Button
          type="submit"
          variant="normal"
          label={
            isSubmitting
              ? isEditing
                ? "Guardando..."
                : "Creando..."
              : isEditing
                ? "Guardar cambios"
                : "Crear producto"
          }
          icon={<PlusIcon />}
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        />
      </div>
    </form>
  );
}

export default NewProductForm;
